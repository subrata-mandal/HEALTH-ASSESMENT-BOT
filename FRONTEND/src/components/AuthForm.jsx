import { useState } from "react";
import { authenticate } from "../services/api";

function AuthForm({ mode, onModeChange, onAuthenticated }) {
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [message, setMessage] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const isSignUp = mode === "signup";

	const handleSubmit = async (event) => {
		event.preventDefault();
		setMessage("");
		setIsLoading(true);

		try {
			const payload = isSignUp
				? { username, email, phone, password }
				: { email, phone, password };

			const data = await authenticate(mode, payload);
			onAuthenticated(data.user, isSignUp ? "Account created successfully." : "Login successful.");
			setPassword("");
		} catch (error) {
			setMessage(error.message);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="border-t-[5px] border-teal-600 bg-white p-7 shadow-[7px_7px_0_#c4d2d9] sm:p-[38px] sm:shadow-[12px_12px_0_#c4d2d9]">
			<p className="font-mono text-[11px] font-medium uppercase text-[#5c6e7b]">Account access</p>
			<div className="flex items-end justify-between gap-4">
				<h2 className="my-[10px] mb-7 text-[34px] font-bold">{isSignUp ? "Sign up" : "Sign in"}</h2>
				<div className="mb-7 flex gap-3.5" role="tablist" aria-label="Account access mode">
					<button type="button" className={`cursor-pointer border-0 border-b-2 bg-transparent pb-1.5 text-[13px] font-bold transition ${!isSignUp ? "border-teal-600 text-[#0d6268]" : "border-transparent text-[#5c6e7b] hover:border-teal-600"}`} onClick={() => { onModeChange("signin"); setMessage(""); }}>Sign in</button>
					<button type="button" className={`cursor-pointer border-0 border-b-2 bg-transparent pb-1.5 text-[13px] font-bold transition ${isSignUp ? "border-teal-600 text-[#0d6268]" : "border-transparent text-[#5c6e7b] hover:border-teal-600"}`} onClick={() => { onModeChange("signup"); setMessage(""); }}>Sign up</button>
				</div>
			</div>
			<form className="grid gap-2.5" onSubmit={handleSubmit}>
				{isSignUp && <><label className="mt-2 text-[13px] font-bold" htmlFor="username">Full name</label><input className="w-full border border-[#cbd7dd] bg-white p-3.5 text-[#172a3a] outline-none focus:border-teal-600 focus:ring-2 focus:ring-[#8bc5c7]" id="username" type="text" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="name" required /></>}
				{isSignUp ? (
					<>
						<label className="mt-2 text-[13px] font-bold" htmlFor="email">Email address</label>
						<input className="w-full border border-[#cbd7dd] bg-white p-3.5 text-[#172a3a] outline-none focus:border-teal-600 focus:ring-2 focus:ring-[#8bc5c7]" id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
						<label className="mt-2 text-[13px] font-bold" htmlFor="phone">Phone number</label>
						<input className="w-full border border-[#cbd7dd] bg-white p-3.5 text-[#172a3a] outline-none focus:border-teal-600 focus:ring-2 focus:ring-[#8bc5c7]" id="phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" />
						<p className="text-[11px] font-medium text-[#5c6e7b]">Use either your email or phone number to create the account.</p>
					</>
				) : (
					<>
						<label className="mt-2 text-[13px] font-bold" htmlFor="email">Email or phone number</label>
						<input className="w-full border border-[#cbd7dd] bg-white p-3.5 text-[#172a3a] outline-none focus:border-teal-600 focus:ring-2 focus:ring-[#8bc5c7]" id="email" type="text" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required />
					</>
				)}
				<label className="mt-2 text-[13px] font-bold" htmlFor="password">Password</label>
				<div className="relative">
					<input className="w-full border border-[#cbd7dd] bg-white p-3.5 pr-[68px] text-[#172a3a] outline-none focus:border-teal-600 focus:ring-2 focus:ring-[#8bc5c7]" id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={isSignUp ? "new-password" : "current-password"} required />
					<button className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-1 text-xs font-extrabold text-[#0d6268] hover:text-[#172a3a]" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button>
				</div>
				<button className="mt-4 cursor-pointer border-0 bg-teal-600 px-[18px] py-[15px] font-extrabold text-white transition hover:bg-[#0d6268] disabled:cursor-wait disabled:opacity-65" type="submit" disabled={isLoading}>{isLoading ? (isSignUp ? "Creating account..." : "Signing in...") : (isSignUp ? "Create account" : "Sign in")}</button>
			</form>
			{message && <p className="mt-[18px] text-[13px] leading-relaxed text-[#b34d4d]" role="alert">{message}</p>}
		</div>
	);
}

export default AuthForm;
