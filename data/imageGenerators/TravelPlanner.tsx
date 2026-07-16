import { ImageResponse } from "next/og";

// Image metadata
export const alt = "Travel Planner";
export const size = {
	width: 1920,
	height: 1440,
};

export default function TravelPlannerImage() {
	return new ImageResponse(
		<div tw="flex justify-center bg-[#2e2e2e] items-center justify-center h-full w-full">
			<div tw="flex w-full justify-center items-start border ">
				<div tw="flex flex-col items-center text-white text-md mr-10 mt-12 ">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="40"
						height="40"
						viewBox="0 0 24 24"
						fill="none"
						stroke="white"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<circle
							cx="12"
							cy="12"
							r="10"
						/>
					</svg>

					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>

					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="40"
						height="40"
						viewBox="0 0 24 24"
						fill="none"
						stroke="white"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<circle
							cx="12"
							cy="12"
							r="10"
						/>
					</svg>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>

					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="40"
						height="40"
						viewBox="0 0 24 24"
						fill="none"
						stroke="white"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<circle
							cx="12"
							cy="12"
							r="10"
						/>
					</svg>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>
					<div>|</div>

					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="40"
						height="40"
						viewBox="0 0 24 24"
						fill="none"
						stroke="white"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<circle
							cx="12"
							cy="12"
							r="10"
						/>
					</svg>
				</div>
				<div tw="flex flex-col ">
					<div tw="flex mb-30">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="100"
							height="100"
							viewBox="0 0 24 24"
							fill="none"
							stroke="white"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
						</svg>
					</div>
					<div tw="flex mb-30">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="100"
							height="100"
							viewBox="0 0 24 24"
							fill="none"
							stroke="white"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
							<path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
							<path d="M12 4v6" />
							<path d="M2 18h20" />
						</svg>
					</div>
					<div tw="flex mb-30">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="100"
							height="100"
							viewBox="0 0 24 24"
							fill="none"
							stroke="white"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
							<circle
								cx="12"
								cy="7"
								r="4"
							/>
						</svg>
					</div>
					<div tw="flex mb-30">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="100"
							height="100"
							viewBox="0 0 24 24"
							fill="none"
							stroke="white"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" />
							<circle
								cx="12"
								cy="8"
								r="2"
							/>
							<path d="M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712" />
						</svg>
					</div>
				</div>
			</div>
		</div>,
		{ ...size },
	);
}
