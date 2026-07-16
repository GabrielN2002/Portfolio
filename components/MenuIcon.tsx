export default function MenuIcon({ animate }: { animate: boolean }) {
	return (
		<svg
			className="block"
			width="32"
			height="32"
			viewBox="0 0 8.4666666 8.4666666"
			xmlns="http://www.w3.org/2000/svg"
		>
			<rect
				className={`fill-foreground origin-center transition-all duration-300 ${animate ? "rotate-45 -translate-x-1/4 translate-y-1/4" : ""}`}
				id="line1"
				width="8"
				height="1.5"
				x="0.2"
				y="0.5"
				rx="0.75"
			/>
			<rect
				className={`fill-foreground origin-center transition-all duration-200 ${animate ? "-rotate-45" : ""}`}
				id="line2"
				width="8"
				height="1.5"
				x="0.2"
				y="3.5"
				rx="0.75"
			/>
			<rect
				className={`fill-foreground origin-center transition-all duration-0 ${animate ? "-translate-x-10" : ""}`}
				id="line3"
				width="8"
				height="1.5"
				x="0.2"
				y="6.5"
				rx="0.75"
			/>
		</svg>
	);
}
