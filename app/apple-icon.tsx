import { ImageResponse } from "next/og";

// Image metadata
export const size = {
	width: 120,
	height: 120,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
	return new ImageResponse(
		// ImageResponse JSX element
		<div tw="flex justify-center items-center rounded-lg h-full w-full bg-neutral-900">
			<div tw="flex">
				<svg
					width="42.6"
					height="64.95"
					viewBox="-2 -2 42.6 64.95"
					xmlns="http://www.w3.org/2000/svg"
				>
					<g
						id="svgGroup"
						stroke-linecap="round"
						fill-rule="nonzero"
						fill="#ffffff"
						stroke="none"
						stroke-width="0"
					>
						<path d="M21.050 48.800L21.050 48.800Q17 48.800 13.600 47.475Q10.200 46.150 7.700 43.725Q5.200 41.300 3.800 38.050Q2.400 34.800 2.400 30.900L2.400 30.900Q2.400 27.000 3.800 23.750Q5.200 20.500 7.725 18.075Q10.250 15.650 13.650 14.325Q17.050 13 21.150 13L21.150 13Q25.300 13 28.750 14.350Q32.200 15.700 34.600 18.400L34.600 18.400L31.500 21.500Q29.350 19.400 26.825 18.425Q24.300 17.450 21.350 17.450L21.350 17.450Q18.350 17.450 15.775 18.450Q13.200 19.450 11.325 21.250Q9.450 23.050 8.425 25.525Q7.400 28.000 7.400 30.900L7.400 30.900Q7.400 33.750 8.425 36.225Q9.450 38.700 11.325 40.525Q13.200 42.350 15.750 43.350Q18.300 44.350 21.300 44.350L21.300 44.350Q24.100 44.350 26.675 43.475Q29.250 42.600 31.450 40.550L31.450 40.550L34.300 44.350Q31.700 46.550 28.225 47.675Q24.750 48.800 21.050 48.800ZM34.300 30.700L34.300 44.350L29.500 43.700L29.500 30.700L34.300 30.700Z" />
					</g>
				</svg>
			</div>
		</div>,
		// ImageResponse options
		{
			...size,
		},
	);
}
