import { ImageResponse } from "next/og";

// Image metadata
export const alt = "Aircraft Fuel Consumption Calculator";
export const size = {
	width: 1920,
	height: 1440,
};

export default function ESP32CC1101Image() {
	return new ImageResponse(
		<div tw="flex justify-center bg-[#2e2e2e] items-center justify-center h-full w-full">
			<div tw="flex w-full justify-center items-start border ">
				<div tw="flex flex-col items-center text-white text-md mr-10 mt-12 ">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="100"
						height="100"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						
					>
						<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
						<path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" />
						<path d="M2 21h13" />
						<path d="M3 9h11" />
					</svg>
				</div>
			</div>
		</div>,
		{ ...size },
	);
}
