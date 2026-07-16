import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
	/* config options here */
	allowedDevOrigins: ["192.168.*.*"],
	images: {
		unoptimized: isDev,
		remotePatterns: [
			{
				protocol: "https",
				hostname: "*",
				pathname: "/**",
			},
		],
		localPatterns: [
			{
				pathname: "/**",
			},
		],
	},
};

export default nextConfig;
