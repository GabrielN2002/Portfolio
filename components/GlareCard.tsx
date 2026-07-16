"use client";

import { ComponentProps, MouseEvent, TouchEvent, useState } from "react";
import { cn } from "@/lib/utils";

type CardEffect = {
	rotationX: number;
	rotationY: number;
	glareX: number;
	glareY: number;
	glareOpacity: number;
};

export function GlareCard({ children, className, ...props }: ComponentProps<"div">) {
	const [cardEffect, setCardEffect] = useState({
		rotationX: 0,
		rotationY: 0,
		glareX: 50,
		glareY: 50,
		glareOpacity: 0,
	});

	const resetCardEffect = () => {
		setCardEffect({
			rotationX: 0,
			rotationY: 0,
			glareX: 50,
			glareY: 50,
			glareOpacity: 0,
		});
	};

	const updateCardEffect = (card: HTMLDivElement, point: { clientX: number; clientY: number }) => {
		const rect = card.getBoundingClientRect();
		const x = point.clientX - rect.left;
		const y = point.clientY - rect.top;
		const centerX = rect.width / 2;
		const centerY = rect.height / 2;
		const normalizedX = (x - centerX) / centerX;
		const normalizedY = (y - centerY) / centerY;
		const maxRotation = 12;

		setCardEffect({
			rotationX: -normalizedY * maxRotation,
			rotationY: normalizedX * maxRotation,
			glareX: (x / rect.width) * 100,
			glareY: (y / rect.height) * 100,
			glareOpacity: 1,
		});
	};

	const updateMousePos = (event: MouseEvent<HTMLDivElement>) => {
		updateCardEffect(event.currentTarget, event);
	};

	const updateTouchPos = (event: TouchEvent<HTMLDivElement>) => {
		const touch = event.touches[0];

		if (!touch) {
			return;
		}

		updateCardEffect(event.currentTarget, touch);
	};
	return (
		<div
			onMouseMove={(e) => updateMousePos(e)}
			onMouseLeave={resetCardEffect}
			onTouchMove={updateTouchPos}
			onTouchEnd={resetCardEffect}
			onTouchCancel={resetCardEffect}
			style={{
				transform: `perspective(900px) rotateX(${cardEffect.rotationX}deg) rotateY(${cardEffect.rotationY}deg)`,
				touchAction: "none",
			}}
			className={cn(
				"relative flex flex-row flex-wrap justify-center gap-3 overflow-hidden border bg-background rounded-xl p-5 transition-transform duration-150 ease-out",
				className,
			)}
			{...props}
		>
			<GlareCardEffect cardEffect={cardEffect} />
			{children}
		</div>
	);
}

function GlareCardEffect({
	cardEffect,
	className,
	...props
}: ComponentProps<"div"> & { cardEffect: CardEffect }) {
	return (
		<div
			className={cn(
				"pointer-events-none absolute inset-0 transition-opacity duration-150 ease-out",
				className,
			)}
			style={{
				background: `radial-gradient(circle at ${cardEffect.glareX}% ${cardEffect.glareY}%, rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0.18) 18%, transparent 42%)`,
				opacity: cardEffect.glareOpacity,
			}}
			{...props}
		/>
	);
}

export function GlareCardTitle({ children, className, ...props }: ComponentProps<"div">) {
	return (
		<div
			className={cn("relative flex text-center", className)}
			{...props}
		>
			<h1>{children}</h1>
		</div>
	);
}

export function GlareCardContent({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			className={cn("relative flex flex-col gap-5", className)}
			{...props}
		/>
	);
}
