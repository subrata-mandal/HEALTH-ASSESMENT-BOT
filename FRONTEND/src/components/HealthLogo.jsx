function HealthLogo({ className = "" }) {
	return (
		<div className={`inline-flex items-center gap-2.5 text-lg font-extrabold tracking-[.02em] text-[#172a3a] ${className}`}>
			<span className="grid size-[34px] place-items-center rounded-[9px] bg-teal-600 text-[27px] leading-none font-normal text-white" aria-hidden="true">+</span>
			<span>MEND <strong className="text-teal-600">Health</strong></span>
		</div>
	);
}

export default HealthLogo;
