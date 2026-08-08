"use client";

import { GlareCard, GlareCardContent, GlareCardTitle } from "@/components/GlareCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link";

export default function Contact() {
	return (
		<div className="flex flex-col gap-5 items-center w-full mx-auto max-w-7xl p-5">
			<h2 className="border-s border-emerald-500 ps-2 self-start">Contact Me</h2>

			<GlareCard className="bg-card shadow-2xl shadow-foreground/15">
				<GlareCardTitle className="items-center">Gabriel Nieves</GlareCardTitle>
				<GlareCardContent>
					<Button
						variant="secondary"
						asChild
					>
						<Link
							target="_blank"
							href="mailto:gabrielnievesruiz@gmail.com"
						>
							<Mail /> <span>gabrielnievesruiz@gmail.com</span>
						</Link>
					</Button>
					<Button
						variant="secondary"
						asChild
					>
						<Link
							target="_blank"
							href="https://github.com/GabrielN2002"
						>
							<SiGithub />
							GitHub
						</Link>
					</Button>
					<div className="flex gap-1">
						<Badge variant="outline">
							<MapPin />
							Puerto Rico
						</Badge>
						<Badge variant="outline">English</Badge>
						<Badge variant="outline">Spanish</Badge>
					</div>
				</GlareCardContent>
			</GlareCard>
		</div>
	);
}
