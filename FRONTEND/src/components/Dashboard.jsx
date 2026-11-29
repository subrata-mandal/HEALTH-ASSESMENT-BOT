import { useState } from "react";
import { askAssistant } from "../services/api";

function Dashboard({ user, message, onLogout }) {
	const quickActions = [
		["Start assessment", "Record symptoms and context.", "#health-assessment"],
		["Ask AI Assistant", "Prepare questions for a clinician.", "#ai-assistant"],
		["View records", "Review your health history.", "#health-records"],
		["Open reports", "See your assessment summaries.", "#reports"],
	];

	const moodOptions = [
		{ emoji: "😄", label: "Great" },
		{ emoji: "🙂", label: "Okay" },
		{ emoji: "😐", label: "Neutral" },
		{ emoji: "😕", label: "Low" },
		{ emoji: "😟", label: "Stressed" },
	];

	const assessmentQuestions = [
		{ label: "Energy level today", options: ["Low", "Moderate", "High"] },
		{ label: "Sleep quality", options: ["Poor", "Fair", "Good"] },
		{ label: "Stress level", options: ["Relaxed", "Balanced", "High"] },
	];

	const reportCards = [
		{ title: "Weekly summary", date: "Oct 18", description: "Mood remains stable with mild fatigue on weekdays." },
		{ title: "Nutrition review", date: "Oct 12", description: "Hydration and meals improved by 18% compared to last week." },
		{ title: "Sleep check", date: "Oct 09", description: "Average sleep increased after a bedtime routine adjustment." },
	];

	const [selectedMood, setSelectedMood] = useState("Okay");
	const [responses, setResponses] = useState({
		"Energy level today": "Moderate",
		"Sleep quality": "Good",
		"Stress level": "Balanced",
	});
	const [assistantMessages, setAssistantMessages] = useState([]);
	const [assistantInput, setAssistantInput] = useState("");
	const [assistantLoading, setAssistantLoading] = useState(false);
	const [assistantError, setAssistantError] = useState("");

	const updateResponse = (question, value) => {
		setResponses((previous) => ({ ...previous, [question]: value }));
	};

	const sendAssistantMessage = async (event) => {
		event.preventDefault();
		const content = assistantInput.trim();
		if (!content || assistantLoading) {
			return;
		}

		const conversation = [...assistantMessages, { role: "user", content }];
		setAssistantMessages(conversation);
		setAssistantInput("");
		setAssistantError("");
		setAssistantLoading(true);

		try {
			const { reply } = await askAssistant(conversation.slice(-12));
			setAssistantMessages([...conversation, { role: "assistant", content: reply }]);
		} catch (error) {
			setAssistantError(error.message);
		} finally {
			setAssistantLoading(false);
		}
	};

	return (
		<section id="dashboard" className="mx-auto w-full max-w-[1180px]">
			<div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
				<div>
					<p className="font-mono text-[11px] font-medium uppercase text-[#5c6e7b]">Personal dashboard</p>
					<h1 className="mt-3 text-4xl font-bold tracking-tight text-[#172a3a] sm:text-6xl">Good morning, {user.username}.</h1>
					<p className="mt-3 max-w-xl leading-relaxed text-[#5c6e7b]">Your health journey, organized in one calm place.</p>
				</div>
				{message && <p className="text-[13px] text-[#0d6268]" role="status">{message}</p>}
			</div>

			<div className="grid gap-4 sm:grid-cols-3">
				<div className="border-t-4 border-teal-600 bg-white p-5 shadow-sm"><p className="font-mono text-[10px] uppercase text-[#5c6e7b]">Profile status</p><p className="mt-4 text-2xl font-bold text-[#172a3a]">Connected</p><p className="mt-2 text-sm text-[#5c6e7b]">Your account is secure.</p></div>
				<div className="border-t-4 border-[#8aa9b5] bg-white p-5 shadow-sm"><p className="font-mono text-[10px] uppercase text-[#5c6e7b]">Assessments</p><p className="mt-4 text-2xl font-bold text-[#172a3a]">Ready</p><p className="mt-2 text-sm text-[#5c6e7b]">Start your first check-in.</p></div>
				<div className="border-t-4 border-[#d5a84f] bg-white p-5 shadow-sm"><p className="font-mono text-[10px] uppercase text-[#5c6e7b]">Next step</p><p className="mt-4 text-2xl font-bold text-[#172a3a]">Health check</p><p className="mt-2 text-sm text-[#5c6e7b]">Capture how you feel today.</p></div>
			</div>

			<div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
				<section id="health-assessment" className="border-t-4 border-teal-600 bg-white p-6 shadow-sm">
					<p className="font-mono text-[11px] uppercase text-[#5c6e7b]">Quick actions</p>
					<h2 className="mt-2 text-2xl font-bold text-[#172a3a]">What would you like to do?</h2>
					<div className="mt-5 grid gap-3 sm:grid-cols-2">{quickActions.map(([title, description, href]) => <a className="rounded-lg border border-[#cbd7dd] p-4 transition hover:border-teal-600 hover:bg-[#f1fafa]" href={href} key={title}><p className="font-bold text-[#172a3a]">{title}</p><p className="mt-1 text-sm text-[#5c6e7b]">{description}</p></a>)}</div>
				</section>
				<section id="profile" className="border-t-4 border-[#8aa9b5] bg-white p-6 shadow-sm"><p className="font-mono text-[11px] uppercase text-[#5c6e7b]">Account</p><h2 className="mt-2 text-2xl font-bold text-[#172a3a]">Your profile</h2><div className="mt-5 border-y border-[#e3eaed] py-4"><p className="text-sm text-[#5c6e7b]">Signed in as</p><p className="mt-1 font-bold text-[#172a3a]">{user.username}</p></div><button className="mt-5 cursor-pointer border-0 bg-[#172a3a] px-4 py-3 text-sm font-extrabold text-white transition hover:bg-[#0d6268]" onClick={onLogout}>Logout securely</button></section>
			</div>

			<div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
				<section className="border-t-4 border-[#d5a84f] bg-white p-6 shadow-sm">
					<p className="font-mono text-[11px] uppercase text-[#5c6e7b]">Assessment</p>
					<h2 className="mt-2 text-2xl font-bold text-[#172a3a]">Daily health check-in</h2>
					<div className="mt-5 space-y-5">
						{assessmentQuestions.map((question) => (
							<div key={question.label}>
								<label className="mb-2 block text-sm font-bold text-[#172a3a]">{question.label}</label>
								<div className="flex flex-wrap gap-2">
									{question.options.map((option) => (
										<button
											key={option}
											type="button"
											className={`rounded-full border px-3 py-2 text-xs font-bold transition ${responses[question.label] === option ? "border-teal-600 bg-[#e7f5f4] text-[#0d6268]" : "border-[#cbd7dd] bg-white text-[#5c6e7b] hover:border-teal-600"}`}
											onClick={() => updateResponse(question.label, option)}
										>
											{option}
										</button>
									))}
								</div>
							</div>
						))}
					</div>
					<button className="mt-5 cursor-pointer border-0 bg-teal-600 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-[#0d6268]">Save check-in</button>
				</section>

				<section className="border-t-4 border-[#8aa9b5] bg-white p-6 shadow-sm">
					<p className="font-mono text-[11px] uppercase text-[#5c6e7b]">Mood tracking</p>
					<h2 className="mt-2 text-2xl font-bold text-[#172a3a]">How are you feeling?</h2>
					<div className="mt-5 flex flex-wrap gap-2">
						{moodOptions.map(({ emoji, label }) => (
							<button
								type="button"
								key={label}
								className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-bold transition ${selectedMood === label ? "border-teal-600 bg-[#e7f5f4] text-[#0d6268]" : "border-[#cbd7dd] bg-white text-[#5c6e7b] hover:border-teal-600"}`}
								onClick={() => setSelectedMood(label)}
							>
								<span aria-hidden="true">{emoji}</span>
								{label}
							</button>
						))}
					</div>
					<div className="mt-5 rounded-xl bg-[#f8fbfc] p-4 text-sm text-[#5c6e7b]">
						Today’s mood: <span className="font-extrabold text-[#172a3a]">{selectedMood}</span>
					</div>
				</section>
			</div>

			<section id="ai-assistant" className="mt-6 border-t-4 border-teal-600 bg-white p-6 shadow-sm">
				<p className="font-mono text-[11px] uppercase text-[#5c6e7b]">AI wellness assistant</p>
				<h2 className="mt-2 text-2xl font-bold text-[#172a3a]">What would you like to ask?</h2>
				<p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5c6e7b]">Get general health and wellness information. This assistant cannot diagnose conditions or replace a healthcare professional. For an emergency, contact local emergency services.</p>
				<div className="mt-5 max-h-96 space-y-3 overflow-y-auto rounded-xl bg-[#f8fbfc] p-4" aria-live="polite">
					{assistantMessages.length === 0 && <p className="text-sm text-[#5c6e7b]">Try asking about sleep, stress, or healthy daily habits.</p>}
					{assistantMessages.map((message, index) => (
						<div key={`${index}-${message.role}`} className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-4 py-3 text-sm leading-relaxed ${message.role === "user" ? "ml-auto bg-[#e7f5f4] text-[#172a3a]" : "bg-white text-[#172a3a] shadow-sm"}`}>
							{message.content}
						</div>
					))}
					{assistantLoading && <p className="text-sm text-[#5c6e7b]">Assistant is thinking...</p>}
				</div>
				{assistantError && <p className="mt-3 text-sm text-[#b34d4d]" role="alert">{assistantError}</p>}
				<form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={sendAssistantMessage}>
					<label className="sr-only" htmlFor="assistant-message">Your message</label>
					<textarea
						id="assistant-message"
						className="min-h-12 flex-1 resize-y rounded-lg border border-[#cbd7dd] px-4 py-3 text-sm text-[#172a3a] outline-none focus:border-teal-600"
						maxLength={2000}
						onChange={(event) => setAssistantInput(event.target.value)}
						placeholder="Type your question..."
						value={assistantInput}
						required
					/>
					<button className="cursor-pointer rounded-lg border-0 bg-teal-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#0d6268] disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={assistantLoading || !assistantInput.trim()}>
						{assistantLoading ? "Sending..." : "Send"}
					</button>
				</form>
			</section>

			<section id="reports" className="mt-6 border-t-4 border-teal-600 bg-white p-6 shadow-sm">
				<p className="font-mono text-[11px] uppercase text-[#5c6e7b]">Reports</p>
				<h2 className="mt-2 text-2xl font-bold text-[#172a3a]">Recent insights</h2>
				<div className="mt-5 grid gap-4 md:grid-cols-3">
					{reportCards.map(({ title, date, description }) => (
						<div key={title} className="rounded-xl border border-[#e3eaed] p-4">
							<div className="flex items-center justify-between gap-3">
								<p className="font-bold text-[#172a3a]">{title}</p>
								<span className="font-mono text-[10px] uppercase text-[#5c6e7b]">{date}</span>
							</div>
							<p className="mt-3 text-sm leading-relaxed text-[#5c6e7b]">{description}</p>
						</div>
					))}
				</div>
			</section>
		</section>
	);
}

export default Dashboard;
