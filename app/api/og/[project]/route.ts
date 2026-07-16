import ImageCropperAPIImage from "@/data/imageGenerators/ImageCropper";
import TravelPlannerImage from "@/data/imageGenerators/TravelPlanner";

export async function GET(request: Request, { params }: { params: Promise<{ project: string }> }) {
	const { project } = await params;

	try {
		if (project == "imageCropper") return ImageCropperAPIImage();
		else if (project == "travelPlanner") return TravelPlannerImage();
	} catch (e: unknown) {
		const message = e instanceof Error ? e.message : String(e);

		return new Response(`Failed to generate the image. ${message}`, {
			status: 500,
		});
	}
}
