import { Button } from "@/components/ui/button";
import Link from "next/link";
import getProjects from "@/data/projects";
import FeaturedProjects from "@/components/FeaturedProjects";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Badge } from "@/components/ui/badge";
import { Mail } from "lucide-react";
import { GlareCard, GlareCardContent } from "@/components/GlareCard";

export default function Home() {
	const projects = getProjects();
	return (
		<div className="flex flex-col items-start gap-5 w-full mx-auto max-w-7xl p-5">
			<div className="max-w-full md:max-w-2xl flex flex-col gap-2">
				<Badge
					className="uppercase"
					variant="outline"
				>
					COMPUTER SCIENCE STUDENT · WEB DEVELOPER
				</Badge>
				<h1 className="bg-linear-to-br from-emerald-200 to-emerald-600 bg-clip-text text-transparent">
					I build clean, practical web applications
				</h1>
				<p>
					I'm <b>Gabriel Nieves</b>, a Computer Science student focused on Next.js, React,
					TypeScript, and creating useful software that solves real problems
				</p>
			</div>

			<div className="flex flex-row gap-3 max-w-2xl">
				<Button
					variant="secondary"
					asChild
				>
					<Link href="/projects">View Projects</Link>
				</Button>

				<Button
					variant="secondary"
					asChild
				>
					<Link
						target="_blank"
						href="/resume.pdf"
					>
						Resume
					</Link>
				</Button>
				<Button
					variant="secondary"
					asChild
				>
					<Link
						target="_blank"
						href="https://github.com/GabrielN2002"
					>
						GitHub
						<SiGithub />
					</Link>
				</Button>
			</div>

			<div className="flex flex-col gap-5 w-full">
				<h2 className="border-s border-emerald-500 ps-2">Featured Projects</h2>
				<FeaturedProjects projects={projects} />
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 w-full">
				<div>
					<h2 className="border-s border-emerald-500 ps-2">Tech Stack</h2>
					<div className="m-2 space-x-2 space-y-2 ">
						{["Next.js", "React", "JavaScipt", "TypeScript", "Tailwind", "Java"].map(
							(tech, index) => (
								<Badge
									variant="outline"
									key={index}
									className="bg-linear-to-br from-emerald-300 to-emerald-600 bg-clip-text text-transparent"
								>
									{tech}
								</Badge>
							),
						)}
					</div>
				</div>

				<div>
					<h2 className="border-s border-emerald-500 ps-2">About Me</h2>
					<div className="m-2 space-x-2 space-y-2">
						<p>Computer Science student from Puerto Rico focused on frontend web development.</p>
						<Button
							asChild
							variant="secondary"
						>
							<Link href="/about">Learn more</Link>
						</Button>
					</div>
				</div>

				<div>
					<h2 className="border-s border-emerald-500 ps-2">Contact Me</h2>
					<div className="m-2">
						<GlareCard className="bg-card">
							<GlareCardContent>
								<Button
									variant="secondary"
									asChild
								>
									<Link
										target="_blank"
										href="mailto:gabrielnievesruiz@gmail.com"
									>
										<Mail /> <span>gabrielnievesruiz@gmail.com</span>
									</Link>
								</Button>
								<Button
									variant="secondary"
									asChild
								>
									<Link
										target="_blank"
										href="https://github.com/GabrielN2002"
									>
										GitHub
										<SiGithub />
									</Link>
								</Button>
							</GlareCardContent>
						</GlareCard>
					</div>
				</div>
			</div>
		</div>
	);
}
