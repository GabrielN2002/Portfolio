import { ImageResponse } from "next/og";

// Image metadata
export const size = {
	width: 32,
	height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
	return new ImageResponse(
		// ImageResponse JSX element
		<div tw="flex justify-center items-center rounded-lg h-full w-full bg-neutral-900">
			<div tw="flex">
				<svg
					width="23.3"
					height="34.475"
					viewBox="-2 -2 23.3 34.475"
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
						<path d="M10.525 24.450L10.525 24.450Q8.475 24.450 6.763 23.787Q5.050 23.125 3.775 21.912Q2.500 20.700 1.800 19.050Q1.100 17.400 1.100 15.450L1.100 15.450Q1.100 13.500 1.800 11.850Q2.500 10.200 3.788 8.987Q5.075 7.775 6.800 7.112Q8.525 6.450 10.575 6.450L10.575 6.450Q12.800 6.450 14.588 7.175Q16.375 7.900 17.600 9.300L17.600 9.300L15.550 11.300Q14.525 10.275 13.338 9.787Q12.150 9.300 10.725 9.300L10.725 9.300Q9.350 9.300 8.175 9.750Q7 10.200 6.150 11.025Q5.300 11.850 4.838 12.975Q4.375 14.100 4.375 15.450L4.375 15.450Q4.375 16.775 4.838 17.900Q5.300 19.025 6.150 19.862Q7 20.700 8.150 21.150Q9.300 21.600 10.700 21.600L10.700 21.600Q12 21.600 13.213 21.188Q14.425 20.775 15.525 19.800L15.525 19.800L17.375 22.225Q16 23.325 14.188 23.887Q12.375 24.450 10.525 24.450ZM17.375 15.250L17.375 22.225L14.300 21.800L14.300 15.250L17.375 15.250Z" />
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
