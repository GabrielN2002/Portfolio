import ProjectCard from "@/components/ProjectCard";
import getProjects from "@/data/projects";

export default function Projects() {
	const projects = getProjects();
	

	return (
		<div className="flex flex-col items-start gap-5 w-full mx-auto max-w-7xl p-5">
			<h2 className="border-s border-emerald-500 ps-2">Projects</h2>

			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
				{projects.map((project, _index) => (
					<ProjectCard
						key={project.title}
						project={project}
					/>
				))}
			</div>
		</div>
	);
}
