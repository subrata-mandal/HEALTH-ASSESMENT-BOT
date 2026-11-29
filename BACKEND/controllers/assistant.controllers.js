const maxConversationMessages = 12;
const maxMessageLength = 2000;
const maxConversationLength = 8000;

export const getAssistantMessageError = (messages) => {
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > maxConversationMessages) {
        return "Send between 1 and 12 conversation messages.";
    }

    let conversationLength = 0;
    for (const message of messages) {
        if (
            !message ||
            !["user", "assistant"].includes(message.role) ||
            typeof message.content !== "string" ||
            !message.content.trim() ||
            message.content.length > maxMessageLength
        ) {
            return "Each message must have a valid role and contain up to 2,000 characters.";
        }

        conversationLength += message.content.length;
    }

    if (conversationLength > maxConversationLength) {
        return "The conversation is too long. Start a new conversation.";
    }

    if (messages[messages.length - 1].role !== "user") {
        return "The latest conversation message must be from you.";
    }

    return null;
};

export const extractAssistantText = (response) => {
    if (typeof response.output_text === "string" && response.output_text.trim()) {
        return response.output_text.trim();
    }

    const text = response.output
        ?.flatMap((item) => item.content || [])
        .filter((content) => content.type === "output_text" && typeof content.text === "string")
        .map((content) => content.text)
        .join("")
        .trim();

    return text || null;
};

export const replyToAssistant = async (req, res) => {
    const { messages } = req.body || {};
    const validationError = getAssistantMessageError(messages);
    if (validationError) {
        return res.status(400).json({ message: validationError });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        return res.status(503).json({ message: "The AI assistant is not configured. Add OPENAI_API_KEY to the backend environment." });
    }

    try {
        const response = await fetch("https://api.openai.com/v1/responses", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: process.env.OPENAI_MODEL || "gpt-4o-mini",
                instructions: "You are a supportive health and wellness assistant. Provide general educational information, not medical diagnoses or treatment plans. Encourage users to contact a qualified healthcare professional for personal medical advice. If the user may be experiencing a medical emergency or immediate danger, tell them to contact local emergency services now. Be clear about uncertainty and ask a brief clarifying question when needed.",
                input: messages.map(({ role, content }) => ({ role, content: content.trim() })),
                max_output_tokens: 500
            }),
            signal: AbortSignal.timeout(30000)
        });

        if (!response.ok) {
            console.error("OpenAI assistant request failed with status:", response.status);
            return res.status(502).json({ message: "The AI assistant could not respond right now. Please try again shortly." });
        }

        const data = await response.json();
        const reply = extractAssistantText(data);
        if (!reply) {
            console.error("OpenAI assistant returned no text output.");
            return res.status(502).json({ message: "The AI assistant returned an empty response. Please try again." });
        }

        return res.status(200).json({ reply });
    } catch (error) {
        console.error("OpenAI assistant request error:", error.message);
        return res.status(502).json({ message: "The AI assistant could not respond right now. Please try again shortly." });
    }
};
