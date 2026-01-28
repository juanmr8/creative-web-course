"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { SplitText } from "gsap/all";

gsap.registerPlugin(SplitText);

export default function Page() {
	const containerRef = useRef(null);

	useGSAP(() => {
		const split = SplitText.create(".title", { type: 'chars '});
		gsap.from(split.chars, {
			opacity: 0,
			x: -100,
			duration: 1,
			stagger: 0.03,
			ease: 'power2.out'
		})
	}, { scope: containerRef })
	return (
		<div className="bg-blue-300 text-black">
			<div ref={containerRef} className="flex h-screen items-end justify-left overflow-hidden">
				<h1 className="title font-black text-[min(20rem,30vw)] leading-none pb-[0.1em] text-left">
					GSAP
					<br />
					tweens
				</h1>
			</div>
		</div>
	);
}
