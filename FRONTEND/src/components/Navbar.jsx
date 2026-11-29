import HealthLogo from "./HealthLogo";

function Navbar({ user, authMode, onAuthModeChange, onLogout }) {
	const navigationItems = [
		["Dashboard", "#dashboard"],
		["Health Assessment", "#health-assessment"],
		["AI Assistant", "#ai-assistant"],
		["Health Records", "#health-records"],
		["Reports", "#reports"],
		["Profile", "#profile"],
		["Settings", "#settings"],
	];
	const initials = user?.username?.slice(0, 2).toUpperCase() || "MH";

	return (
		<nav className="mx-auto mb-[26px] w-full max-w-[1180px] overflow-hidden rounded-xl border border-[#cbd7dd] bg-white shadow-[0_8px_24px_rgba(23,42,58,0.06)] sm:mb-[34px]" aria-label="Main navigation">
			<div className="flex min-h-[68px] items-center justify-between gap-4 border-b border-[#e3eaed] px-4 sm:px-6">
				<HealthLogo />
				<div className="flex items-center gap-3.5 sm:gap-5">
					<span className="hidden items-center gap-[7px] font-mono text-[11px] font-medium text-[#5c6e7b] lg:inline-flex"><span className="size-[7px] rounded-full bg-[#42a56b]" /> Secure health access</span>
				{user ? (
					<div className="flex items-center gap-3">
						<div className="hidden text-right sm:block"><p className="text-[12px] font-extrabold text-[#172a3a]">{user.username}</p><p className="font-mono text-[10px] uppercase text-[#5c6e7b]">Member</p></div>
						<span className="grid size-9 place-items-center rounded-full bg-[#d7e5e8] text-xs font-extrabold text-[#0d6268]">{initials}</span>
						<button className="cursor-pointer border-0 bg-transparent text-[12px] font-extrabold text-[#5c6e7b] transition hover:text-[#0d6268]" onClick={onLogout}>Logout</button>
					</div>
				) : (
					<div className="flex items-center gap-2" aria-label="Authentication navigation">
						<span className="hidden font-mono text-[10px] font-medium uppercase text-[#5c6e7b] md:inline">Account access</span>
						<button className={`cursor-pointer rounded-lg border px-3 py-2 text-[12px] font-extrabold transition ${authMode === "signin" ? "border-[#172a3a] bg-[#172a3a] text-white" : "border-[#cbd7dd] bg-white text-[#5c6e7b] hover:border-teal-600 hover:text-[#0d6268]"}`} onClick={() => onAuthModeChange("signin")}>Sign in</button>
						<button className={`cursor-pointer rounded-lg border px-3 py-2 text-[12px] font-extrabold transition ${authMode === "signup" ? "border-teal-600 bg-teal-600 text-white" : "border-teal-600 bg-white text-[#0d6268] hover:bg-[#e7f5f4]"}`} onClick={() => onAuthModeChange("signup")}>Create account</button>
					</div>
				)}
			</div>
			</div>
			{user && <div className="flex gap-1 overflow-x-auto bg-[#f8fbfc] px-3 py-2 text-[13px] font-bold whitespace-nowrap sm:gap-2 sm:px-5">
				{navigationItems.map(([label, href], index) => <a key={label} className={`rounded-lg px-3 py-2 transition hover:bg-[#e7f5f4] hover:text-[#0d6268] ${index === 0 ? "bg-[#e7f5f4] text-[#0d6268]" : "text-[#5c6e7b]"}`} href={href}>{label}</a>)}
			</div>}
		</nav>
	);
}

export default Navbar;
