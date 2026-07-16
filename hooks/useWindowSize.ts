import { useEffect, useState } from "react";

const getWindowSize = () => {
	const { innerWidth: width, innerHeight: height } = window;
	return { width, height };
};

export default function useWindowSize() {
	const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

	useEffect(() => {
		setWindowSize(getWindowSize());

		window.addEventListener("resize", () => {
			setWindowSize(getWindowSize());
		});

		return () =>
			window.removeEventListener("resize", () => {
				setWindowSize(getWindowSize());
			});
	}, []);

	return windowSize;
}
