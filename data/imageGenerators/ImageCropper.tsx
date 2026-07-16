import { ImageResponse } from "next/og";

// Image metadata
export const alt = "Image Cropper API";
export const size = {
	width: 1920,
	height: 1440,
};

export const contentType = "image/png";

function CropGrid({ rows = 3, cols = 3 }: { rows?: number; cols?: number }) {
	return (
		<div
			style={{
				display: "flex",
				position: "absolute",
				top: 0,
				right: 0,
				bottom: 0,
				left: 0,
			}}
		>
			{/* Vertical lines */}
			{Array.from({ length: cols - 1 }).map((_, index) => (
				<div
					key={`vertical-${index}`}
					tw="bg-gray-500/30"
					style={{
						position: "absolute",
						top: 0,
						bottom: 0,
						left: `${((index + 1) / cols) * 100}%`,
						width: "5px",
					}}
				/>
			))}

			{/* Horizontal lines */}
			{Array.from({ length: rows - 1 }).map((_, index) => (
				<div
					key={`horizontal-${index}`}
					tw="bg-gray-500/30"
					style={{
						position: "absolute",
						left: 0,
						right: 0,
						top: `${((index + 1) / rows) * 100}%`,
						height: "5px",
					}}
				/>
			))}
		</div>
	);
}

export default async function ImageCropperAPIImage() {
	return new ImageResponse(
		<div tw="flex justify-center bg-[#2e2e2e] items-center h-full w-full">
			<div tw="flex flex-col relative rounded-2xl h-3/4 w-3/4 p-5">
				{/* Crop preview area */}
				<div tw="flex flex-1 relative border-2 border-gray-500/30 justify-center items-center">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="100"
						height="100"
						viewBox="0 0 24 24"
						fill="none"
						stroke="white"
						stroke-width="1"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M16 5h6" />
						<path d="M19 2v6" />
						<path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
						<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
						<circle
							cx="9"
							cy="9"
							r="2"
						/>
					</svg>
					<div tw="absolute -top-2 -left-2 bg-white h-8 w-2 "></div>
					<div tw="absolute -top-2 -left-2 bg-white h-2 w-8 "></div>

					<div tw="absolute -top-2 -right-2 bg-white h-8 w-2 rounded-full"></div>
					<div tw="absolute -top-2 -right-2 bg-white h-2 w-8 rounded-full"></div>

					<div tw="absolute -bottom-2 -left-2 bg-white h-8 w-2 rounded-full"></div>
					<div tw="absolute -bottom-2 -left-2 bg-white h-2 w-8 rounded-full"></div>

					<div tw="absolute -bottom-2 -right-2 bg-white h-8 w-2 rounded-full"></div>
					<div tw="absolute -bottom-2 -right-2 bg-white h-2 w-8 rounded-full"></div>

					<CropGrid
						rows={3}
						cols={4}
					/>
				</div>
			</div>
		</div>,
		{
			...size,
		},
	);
}
