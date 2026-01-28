"use client";

import { cn } from "@/lib/utils";
import s from "./styles.module.css";
import React, { useEffect, useRef, useState } from "react";
import { distance } from "@/lib/math";

export default function Page() {
	// For performance, use : https://react-scan.com/
	const titleRef = useRef<HTMLHeadingElement>(null)

	useEffect(() => {
		const controller = new AbortController();
		window.addEventListener(
			"mousemove",
			(event) => {
				if (!titleRef.current) return;

				const mouseX = event.clientX;
				const mouseY = event.clientY;

				const screenW = window.innerWidth;
				const screenH = window.innerHeight;

				const centerX = screenW / 2;
				const centerY = screenH / 2;


				const maxDist = distance(0, 0, centerX, centerY);
				let dist = distance(centerX, centerY, event.clientX, event.clientY);

				dist /= maxDist;

				titleRef.current.style.setProperty("--distance", dist.toString());
			},
			{ signal: controller.signal });

		return () => {
			controller.abort()
		};
	}, [])
	return (
		<div
			className={cn(
				"w-screen h-screen text-white flex items-center justify-center",
				s.grid
			)}
		>
			<h1
				ref={titleRef}
				className={cn(
					"uppercase text-[10vh] leading-none relative",
					s["title"]
				)}
			>
				Variables
			</h1>
		</div>
	);
}
