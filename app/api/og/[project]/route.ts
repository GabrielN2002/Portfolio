import ESP32CC1101Image from "@/data/imageGenerators/ESP32CC1101";
import FuelCheck from "@/data/imageGenerators/FuelCheck";
import ImageCropperAPIImage from "@/data/imageGenerators/ImageCropper";
import TravelPlannerImage from "@/data/imageGenerators/TravelPlanner";

export async function GET(request: Request, { params }: { params: Promise<{ project: string }> }) {
	const { project } = await params;

	try {
		if (project == "imageCropper") return ImageCropperAPIImage();
		else if (project == "travelPlanner") return TravelPlannerImage();
		else if (project == "esp32CC1101") return ESP32CC1101Image();
		else if (project == "fuelCheck") return FuelCheck();
	} catch (e: unknown) {
		const message = e instanceof Error ? e.message : String(e);

		return new Response(`Failed to generate the image. ${message}`, {
			status: 500,
		});
	}
}
