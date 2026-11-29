import { useEffect, useState } from "react";
import AuthForm from "./components/AuthForm";
import Dashboard from "./components/Dashboard";
import HealthLogo from "./components/HealthLogo";
import Navbar from "./components/Navbar";
import { getCurrentUser, logout } from "./services/api";

function App() {
	const [authMode, setAuthMode] = useState("signin");
	const [user, setUser] = useState(null);
	const [message, setMessage] = useState("");

	useEffect(() => {
		getCurrentUser()
			.then((data) => setUser(data.user))
			.catch(() => setUser(null));
	}, []);

	const handleAuthenticated = (authenticatedUser, statusMessage) => {
		setUser(authenticatedUser);
		setMessage(statusMessage);
	};

	const handleLogout = async () => {
		try {
			await logout();
			setUser(null);
			setMessage("You have been logged out.");
		} catch (error) {
			setMessage(error.message);
		}
	};

	if (user) {
		return (
			<main className="min-h-screen bg-[radial-gradient(circle_at_15%_20%,#d7e5e8_0,transparent_30%),#eef3f5] px-5 py-5 sm:px-[6vw] sm:py-6">
				<Navbar user={user} onLogout={handleLogout} />
				<Dashboard user={user} message={message} onLogout={handleLogout} />
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-[radial-gradient(circle_at_15%_20%,#d7e5e8_0,transparent_30%),#eef3f5] px-5 py-5 sm:px-[6vw] sm:py-6">
			<Navbar user={null} authMode={authMode} onAuthModeChange={(mode) => { setAuthMode(mode); setMessage(""); }} />
			<section className="mx-auto grid w-full max-w-[1050px] items-center gap-7 sm:gap-[70px] md:grid-cols-[1.2fr_.8fr]">
				<div className="py-5">
					<HealthLogo />
					<p className="font-mono text-[11px] font-medium uppercase text-[#5c6e7b]">Health Assessment Bot</p>
					<h1 className="my-[18px] max-w-[650px] text-5xl font-bold leading-[.98] sm:text-[clamp(42px,6vw,78px)]">Understand your health, one step at a time.</h1>
					<p className="max-w-[420px] leading-relaxed text-[#5c6e7b]">{authMode === "signin" ? "Sign in to continue your personal health assessment." : "Create an account to begin your personal health assessment."}</p>
				</div>

				<AuthForm mode={authMode} onModeChange={(mode) => { setAuthMode(mode); setMessage(""); }} onAuthenticated={handleAuthenticated} />
			</section>
		</main>
	);
}

export default App;
