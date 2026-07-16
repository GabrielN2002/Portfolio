import ImageCropperAPIImage from "./imageGenerators/ImageCropper";

export type Project = {
	title: string;
	description: string;
	link: string;
	image: ProjectImage;
	detailsLink: string;
	githubLink: string;
	techStack: string[];
};

type ProjectImage = {
	path: string;
	alt: string;
	width: number;
	height: number;
};

const projects: Project[] = [
	{
		title: "Travel Planner",
		description:
			"Create trips, add people, destinations and more with this flexible travel planner.",
		link: "#",
		image: {
			path: "/api/og/travelPlanner",
			alt: "Placeholder Image",
			width: 600,
			height: 400,
		},
		detailsLink: "#",
		githubLink: "#",
		techStack: ["Next.JS", "TypeScript", "Tailwind"],
	},
	{
		title: "Image Cropper API",
		description:
			"Keep your frontend responsive and fast by offloading image processing to a dedicated image cropping service. Powered by Java SpringBoot.",
		link: "#",

		image: {
			path: "/api/og/imageCropper",
			alt: "Placeholder Image",
			width: 600,
			height: 400,
		},
		detailsLink: "#",
		githubLink: "#",
		techStack: ["Spring Boot", "Java"],
	},
];

export default function getProjects() {
	return projects;
}
