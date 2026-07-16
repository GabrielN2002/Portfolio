"use client";

import Link from "next/link";
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
} from "./ui/navigation-menu";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import useWindowSize from "../hooks/useWindowSize";
import { usePathname } from "next/navigation";
import { SiGithub } from "@icons-pack/react-simple-icons";
import MenuIcon from "./MenuIcon";

type NavItem = {
	name: string;
	link: string;
	target: string;
	icon: any | undefined;
};

export default function NavigationBar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const windowSize = useWindowSize();

	const pathName = usePathname();

	useEffect(() => {
		setIsMenuOpen(false);
		document.body.style.overflow = "visible";
	}, [windowSize]);

	const GitHubIcon = <SiGithub className="size-5" />;

	const navItems: NavItem[] = [
		{ name: "Home", link: "/", target: "_self", icon: undefined },
		{ name: "Projects", link: "/projects", target: "_self", icon: undefined },
		{ name: "About", link: "/about", target: "_self", icon: undefined },
		{ name: "Contact", link: "/contact", target: "_self", icon: undefined },
		{ name: "GitHub", link: "https://github.com/GabrielN2002", target: "_blank", icon: GitHubIcon },
	];

	const handleMenuToggle = () => {
		setIsMenuOpen(!isMenuOpen);

		if (isMenuOpen) {
			document.body.style.overflow = "visible";
		} else {
			document.body.style.overflow = "hidden";
		}
	};

	return (
		<>
			<div className="hidden md:flex sticky top-0 w-full max-w-7xl bg-background mx-auto py-2 z-50 justify-center">
				<NavigationMenu className="">
					<NavigationMenuList className="flex flex-row gap-2">
						{navItems.map((item, index) => (
							<NavigationMenuItem key={index}>
								<NavigationMenuLink asChild>
									<Link
										target={item.target}
										href={item.link}
										className={`focus:bg-transparent ${pathName == item.link && "underline underline-offset-4"}`}
									>
										{item.icon ? item.icon : item.name}
									</Link>
								</NavigationMenuLink>
							</NavigationMenuItem>
						))}
					</NavigationMenuList>
				</NavigationMenu>
			</div>

			{/* Small Screens */}
			<div className="md:hidden flex sticky top-0 w-full bg-background py-2 justify-end z-50">
				<Button
					onClick={handleMenuToggle}
					variant="ghost"
					className=""
				>
					<MenuIcon animate={isMenuOpen} />
				</Button>
			</div>
			<NavigationMenu
				orientation="vertical"
				className={`min-w-full fixed top-10 bg-background items-start justify-start h-0 opacity-0 transition-all duration-300 ${isMenuOpen && "h-dvh overflow-hidden z-10 opacity-100"}`}
			>
				{isMenuOpen && (
					<NavigationMenuList className="flex flex-col items-start ps-10 font-bold pt-2 gap-2">
						{navItems.map((item, index) => (
							<NavigationMenuItem key={index}>
								<NavigationMenuLink asChild>
									<Link
										className={`text-xl ${pathName == item.link ? "underline underline-offset-4" : ""}`}
										onClick={handleMenuToggle}
										target={item.target}
										href={item.link}
									>
										{item.icon ? item.icon : item.name}
									</Link>
								</NavigationMenuLink>
							</NavigationMenuItem>
						))}
					</NavigationMenuList>
				)}
			</NavigationMenu>
		</>
	);
}
