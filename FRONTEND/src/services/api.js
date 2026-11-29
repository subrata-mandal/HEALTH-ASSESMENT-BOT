const apiBaseUrl = `${import.meta.env.VITE_API_URL || "http://localhost:8000"}/api`;

async function request(endpoint, options = {}) {
	const response = await fetch(`${apiBaseUrl}${endpoint}`, {
		credentials: "include",
		...options,
	});
	const data = await response.json();

	if (!response.ok) {
		throw new Error(data.message || "Request failed.");
	}

	return data;
}

export const getCurrentUser = () => request("/user/current");

export const authenticate = (mode, credentials) => request(`/auth/${mode === "signup" ? "signup" : "login"}`, {
	method: "POST",
	headers: { "Content-Type": "application/json" },
	body: JSON.stringify(credentials),
});

export const logout = () => request("/auth/logout");

export const askAssistant = (messages) => request("/user/assistant", {
	method: "POST",
	headers: { "Content-Type": "application/json" },
	body: JSON.stringify({ messages }),
});
