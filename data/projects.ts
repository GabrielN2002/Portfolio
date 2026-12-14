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
	// {
	// 	title: "Travel Planner",
	// 	description:
	// 		"Create trips, add people, destinations and more with this flexible travel planner.",
	// 	link: "",
	// 	image: {
	// 		path: "/api/og/travelPlanner",
	// 		alt: "Placeholder Image",
	// 		width: 600,
	// 		height: 400,
	// 	},
	// 	detailsLink: "",
	// 	githubLink: "",
	// 	techStack: ["Next.JS", "TypeScript", "Tailwind"],
	// },
	// {
	// 	title: "Image Cropper API",
	// 	description:
	// 		"Keep your frontend responsive and fast by offloading image processing to a dedicated image cropping service. Powered by Java SpringBoot.",
	// 	link: "",

	// 	image: {
	// 		path: "/api/og/imageCropper",
	// 		alt: "Placeholder Image",
	// 		width: 600,
	// 		height: 400,
	// 	},
	// 	detailsLink: "",
	// 	githubLink: "",
	// 	techStack: ["Spring Boot", "Java"],
	// },
	{
		title: "ESP32 Based RF Transmitter",
		description:
			"A compact 318 MHz OOK RF transmitter built with an Adafruit Feather ESP32 V2 and CC1101 transceiver. Developed with the Arduino framework, the firmware wakes the device upon button input, transmits a stored signal, displays battery status through the onboard NeoPixel, and returns the system to deep sleep for reduced power consumption. Compatibility with the Flipper Zero raw recording format enables signal storage and transmission.",
		link: "",
		image: {
			path: "/api/og/esp32CC1101",
			alt: "Project Image",
			width: 600,
			height: 400,
		},
		detailsLink: "",
		githubLink: "https://github.com/GabrielN2002/ESP32-Based-RF-Transmitter",
		techStack: ["Arduino"],
	},
	{
		title: "Fuel Check",
		description:
			"A Progressive Web App (PWA) designed for aviation crews to calculate fuel consumption rates, remaining flight endurance, and projected fuel exhaustion times. Features a built-in timer, VFR and IFR reserve calculations, persistent local storage, and full offline functionality.",
		link: "https://fuel-check.gabrielnieves.dev",
		image: { path: "/api/og/fuelCheck", alt: "Project Image", width: 600, height: 400 },
		detailsLink: "",
		githubLink: "https://github.com/GabrielN2002/fuel-check",
		techStack: ["React", "TypeScript", "Vite", "Tailwind", "shadcn/ui", "PWA"],
	},
];

export default function getProjects() {
	return projects;
}
