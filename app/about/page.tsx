export default function About() {
	return (
		<div className="flex flex-col gap-5 w-full mx-auto max-w-7xl p-5">
			<div className="">
				<h2 className="border-s border-emerald-500 ps-2">About Me</h2>
				<div className="flex flex-col gap-2 p-3">
					<p>
						I'm Gabriel Nieves, a Computer Science student from Puerto Rico focused on frontend web
						development. Most of my experience comes from building web applications with React,
						Next.js, TypeScript, and Tailwind CSS.
					</p>
					<p>
						I enjoy creating clean and practical user interfaces that are easy to use and maintain.
						Through each project, I focus on improving my development skills, writing organized
						code, and building applications that solve real problems.
					</p>
				</div>
			</div>
			<div className="flex flex-col gap-3">
				<h2 className="border-s border-emerald-500 ps-2">Skills</h2>
				<div className="flex flex-col gap-3 p-3 rounded-xl">
					<div>
						<p className="font-bold">Programming Languages:</p>
						<ul className="list-inside list-disc">
							<li>Java</li>
							<li>JavaScript</li>
							<li>TypeScript</li>
							<li>SQL</li>
						</ul>
					</div>
					<div>
						<p className="font-bold">Embedded Development:</p>
						<ul className="list-inside list-disc">
							<li>ESP32</li>
							<li>Arduino</li>
							<li>CC1101</li>
						</ul>
					</div>

					<div>
						<p className="font-bold">Web Technologies:</p>
						<ul className="list-inside list-disc">
							<li>HTML</li>
							<li>CSS</li>
							<li>React</li>
							<li>Next.js</li>
							<li>Tailwind CSS</li>
						</ul>
					</div>
					<div>
						<p className="font-bold">Tools & Platforms:</p>
						<ul className="list-inside list-disc">
							<li>Git</li>
							<li>Autodesk Fusion 360</li>
							<li>EasyEDA</li>
						</ul>
					</div>
				</div>
			</div>
			<div className="flex flex-col gap-3">
				<h2 className="border-s border-emerald-500 ps-2">Education</h2>

				<div className="p-3">
					<p className="font-bold">Inter American University of Puerto Rico, Aguadilla, PR</p>
					<div className="flex flex-col md:flex-row justify-between ps-3">
						<span>Bachelor of Science in Computer Science</span>
						<span>Jan 2024-Present</span>
					</div>
					<br />
					<div className="flex flex-col md:flex-row italic text-xs gap-2 ps-3">
						<span>
							Previously pursued coursework in Airway Sciences and Aircraft Systems Management
						</span>
						<span>Aug 2021 - Dec 2023</span>
					</div>
				</div>

				<div className="p-3">
					<p className="font-bold">US Army Aviation Logistics School, Ft Eustis, VA </p>
					<div className="flex flex-col md:flex-row justify-between ps-3">
						<span>UH-60 A/L-M Helicopter Repairer</span>
						<span>Jan - Jun 2021</span>
					</div>
				</div>
			</div>
			<div className="flex flex-col gap-3">
				<h2 className="border-s border-emerald-500 ps-2">Outside of code</h2>
				<div className="p-3">
					<p>
						Outside of programming, I enjoy a good view. Whether I'm hiking or flying as a
						helicopter crew chief with the Army National Guard, I like seeing Puerto Rico from a
						different perspective.
					</p>
				</div>
			</div>
		</div>
	);
}
