import { ImageResponse } from "next/og";

// Image metadata
export const alt = "ESP32 RF Transmitter";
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
						<path d="M2 12 7 2" />
						<path d="m7 12 5-10" />
						<path d="m12 12 5-10" />
						<path d="m17 12 5-10" />
						<path d="M4.5 7h15" />
						<path d="M12 16v6" />
					</svg>
				</div>
			</div>
		</div>,
		{ ...size },
	);
}
