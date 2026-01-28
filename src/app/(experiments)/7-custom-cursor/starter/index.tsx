"use client";

import { PointerEventHandler, useCallback, useEffect, useRef, useState } from "react";
import s from "./styles.module.css";
import { lerp } from "@/lib/math";
import gsap from "gsap";

export default function Page() {
	const cursorTargetRef = useRef({
		x: 0,
		y: 0,
	});
	const cursorPosRef = useRef({
		x: 0,
		y: 0,
	});
	const mouseRef = useRef<HTMLDivElement>(null);

	const [snap, setSnap] = useState<null | { x: number, y: number, h: number, w: number }>(null);

	useEffect(() => {
		const callback: gsap.TickerCallback = (time, deltaTime) => {
			if (snap) {
				cursorPosRef.current.x = lerp(
					cursorPosRef.current.x,
					snap.x,
					deltaTime * 0.01
				)
				cursorPosRef.current.y = lerp(
					cursorPosRef.current.y,
					snap.y,
					deltaTime * 0.01
				)
			} else {
				cursorPosRef.current.x = lerp(
					cursorPosRef.current.x,
					cursorTargetRef.current.x,
					deltaTime * 0.01
				)
				cursorPosRef.current.y = lerp(
					cursorPosRef.current.y,
					cursorTargetRef.current.y,
					deltaTime * 0.01
				)
			}

			if (mouseRef.current) {
				mouseRef.current.style.setProperty("--x", cursorPosRef.current.x + "vw")
				mouseRef.current.style.setProperty("--y", cursorPosRef.current.y + "vh")
			}
		}

		const cb = gsap.ticker.add(callback)
		return () => {
			gsap.ticker.remove(cb);
		}
	}, [snap])

	useEffect(() => {
		if (typeof window === "undefined") return;

		const controller = new AbortController();

		window.addEventListener(
			"mousemove",
			(event) => {
				if (!mouseRef.current) return;
				const { innerWidth, innerHeight } = window;
				const x = (event.clientX * 100) / innerWidth;
				const y = (event.clientY * 100) / innerHeight;

				cursorTargetRef.current.x = x;
				cursorTargetRef.current.y = y;
			},
			{ signal: controller.signal }
		);

		return () => {
			controller.abort();
		};
	}, []);

	const onPointerEnter = useCallback<PointerEventHandler<HTMLHeadingElement>>((event) => {
		const rects = event.currentTarget.getClientRects()[0]
		setSnap({
			x: 50, // vw
			y: 50, // vh
			h: rects.height + 20,
			w: rects.width + 20
		});
	}, [])
	const onPointerLeave = useCallback(() => {
		setSnap(null);
	}, [])



	return (
		<div className="w-screen h-screen bg-black text-green-400 flex items-center justify-center">
			<h1 onMouseEnter={onPointerEnter} onMouseLeave={onPointerLeave} className="uppercase text-[10vh] leading-none relative cursor-default pl-[0.1em] opacity-60 hover:opacity-100">
				Start
			</h1>
			<div ref={mouseRef} style={{
				"--w": snap ? snap.w + "px" : undefined,
				"--h": snap ? snap.h + "px" : undefined
			} as React.CSSProperties} className={s.cursor} />
		</div>
	);
}
