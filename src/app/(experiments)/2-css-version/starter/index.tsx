import s from './style.module.css';
export default function Page() {
	const text = [
		"CSS".split(""),
		"Version".split("")
	]
	return (
		<div className="bg-blue-300 text-black">
			<div className="flex h-screen items-end justify-left overflow-hidden">
				<h1 className="title font-black text-[min(20rem,30vw)] leading-none pb-[0.1em] text-left">
					{text[0].map((letter, i) => (
						<span key={i} className={s.letter} style={{ "--index": i } as React.CSSProperties}>{letter}</span>
					))}
					<br />
					{text[1].map((letter, i) => (
						<span key={i} className={s.letter} style={{ "--index": i } as React.CSSProperties}>{letter}</span>
					))}
				</h1>
			</div>
		</div>
	);
}
