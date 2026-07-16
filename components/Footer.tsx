export default function Footer() {
	return (
		<div className="flex justify-center gap-3 border-t w-full mx-auto p-5 bg-background">
			<span>©{new Date().getFullYear()}</span>
			<span>Gabriel Nieves</span>
		</div>
	);
}
