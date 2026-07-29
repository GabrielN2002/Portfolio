"use client";

import { Project } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { ExternalLink, Plus } from "lucide-react";
import { Suspense, useState } from "react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";

type ProjectCardProps = {
	project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
	const [showDescription, setShowDescription] = useState(false);

	return (
		<div className="flex flex-col gap-3">
			<div className="relative">
				<Image
					className="size-full rounded-xl object-cover"
					src={project.image.path}
					alt={project.image.alt}
					width={project.image.width}
					height={project.image.height}
					loading="eager"
					onClick={() => {
						setShowDescription(!showDescription);
					}}
				/>

				<Button
					className="absolute right-3 top-3"
					variant="secondary"
					asChild
				>
					{project.link && (
						<Link
							target="_blank"
							href={project.link}
						>
							Demo <ExternalLink />
						</Link>
					)}
				</Button>

				<div className="absolute bottom-3 left-3">
					<Badge
						variant="secondary"
						className="p-3 text-md"
					>
						{project.title}
					</Badge>
				</div>

				<Button
					onClick={() => {
						setShowDescription(!showDescription);
					}}
					className="absolute bottom-2 right-3"
					variant="secondary"
				>
					<Plus className={`transition-all ${showDescription ? "rotate-45" : "rotate-0"}`} />
				</Button>
			</div>

			<div
				hidden={!showDescription}
				className="flex flex-col gap-3 bg-secondary rounded-xl p-3"
			>
				{project.techStack.length > 0 && (
					<div className="flex gap-3">
						{project.techStack.map((tech, index) => (
							<Badge
								variant="outline"
								key={index}
								className="bg-linear-to-br from-emerald-300 to-emerald-600 bg-clip-text text-transparent"
							>
								{tech}
							</Badge>
						))}
					</div>
				)}
				<div>{project.description}</div>
			</div>

			<div className="flex flex-row gap-3 justify-end">
				{project.detailsLink && (
					<Button
						variant="secondary"
						asChild
					>
						<Link href={project.detailsLink}>View Details</Link>
					</Button>
				)}

				{project.githubLink && (
					<Button
						variant="secondary"
						asChild
					>
						<Link
							target="_blank"
							href={project.githubLink}
						>
							<SiGithub />
						</Link>
					</Button>
				)}
			</div>
		</div>
	);
}
