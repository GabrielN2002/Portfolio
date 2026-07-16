"use client";

import {
	Carousel,
	CarouselContent,
	CarouselItem,
	type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "./ui/button";
import { Circle, CircleChevronLeft, CircleChevronRight, ExternalLink } from "lucide-react";
import { Project } from "@/data/projects";
import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";

type FeaturedProjectsProps = {
	projects: Project[];
};

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
	const [api, setApi] = useState<CarouselApi>();
	const [scrollIndex, setScrollIndex] = useState(0);
	const [scrollList, setScrollList] = useState<number[]>([]);

	useEffect(() => {
		if (!api) {
			return;
		}
		setScrollIndex(api?.selectedScrollSnap());
		setScrollList(api?.scrollSnapList());
	}, [api]);

	api?.on("select", () => {
		setScrollIndex(api?.selectedScrollSnap());
		setScrollList(api?.scrollSnapList());
	});

	return (
		<div>
			<Carousel
				setApi={setApi}
				opts={{
					align: "start",
					loop: true,
				}}
			>
				<CarouselContent>
					{projects.slice(0, 3).map((project, _index) => (
						<CarouselItem
							className="basis-full sm:basis-1/2 "
							key={project.title}
						>
							<ProjectCard project={project} />
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
			<div className="flex py-3 gap-5 justify-end items-center">
				<div className="rounded-full p-0 bg-background">
					{scrollList.map((_item, index) => (
						<Button
							variant={"ghost"}
							key={index}
							onClick={() => api?.scrollTo(index)}
						>
							<Circle
								className="size-3"
								strokeWidth={scrollIndex == index ? 2 : 0.5}
							/>
						</Button>
					))}
				</div>
				<div>
					<Button
						asChild
						variant="ghost"
						onClick={() => api?.scrollPrev()}
					>
						<CircleChevronLeft
							strokeWidth={1}
							className="size-14"
						/>
					</Button>
					<Button
						asChild
						variant="ghost"
						onClick={() => api?.scrollNext()}
					>
						<CircleChevronRight
							strokeWidth={1}
							className="size-14"
						/>
					</Button>
				</div>
			</div>
		</div>
	);
}
