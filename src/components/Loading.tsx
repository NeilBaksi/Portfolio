import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import MarqueeImport from "react-fast-marquee";

// react-fast-marquee ships CommonJS; under Vite 8 the default import can arrive
// as the module namespace ({ default }) instead of the component.
const Marquee = (
	(MarqueeImport as unknown as { default?: typeof MarqueeImport }).default ??
	MarqueeImport
) as typeof MarqueeImport;

const Loading = ({ percent }: { percent: number }) => {
	const { setIsLoading } = useLoading();
	const [loaded, setLoaded] = useState(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [clicked, setClicked] = useState(false);

	useEffect(() => {
		if (percent < 100) return;
		const t1 = setTimeout(() => {
			setLoaded(true);
			const t2 = setTimeout(() => setIsLoaded(true), 1000);
			return () => clearTimeout(t2);
		}, 600);
		return () => clearTimeout(t1);
	}, [percent]);

	useEffect(() => {
		if (!isLoaded) return;
		import("./utils/initialFX").then((module) => {
			setClicked(true);
			setTimeout(() => {
				if (module.initialFX) {
					module.initialFX();
				}
				setIsLoading(false);
			}, 900);
		});
	}, [isLoaded]);

	function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
		const { currentTarget: target } = e;
		const rect = target.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		target.style.setProperty("--mouse-x", `${x}px`);
		target.style.setProperty("--mouse-y", `${y}px`);
	}

	return (
		<>
			<div className="loading-header">
				<a href="/#" className="loader-title" data-cursor="disable">
					NB
				</a>
				<div className={`loaderGame ${clicked && "loader-out"}`}>
					<div className="loaderGame-container">
						<div className="loaderGame-in">
							{[...Array(27)].map((_, index) => (
								<div className="loaderGame-line" key={index}></div>
							))}
						</div>
						<div className="loaderGame-ball"></div>
					</div>
				</div>
			</div>
			<div className="loading-screen">
				<div className="loading-marquee loading-marquee--1">
					<Marquee speed={45}>
						<span> Digital Product Engineer</span> <span>React Developer</span>
						<span> TypeScript Specialist</span> <span>Tech Strategist</span>
						<span> Digital Product Engineer</span> <span>React Developer</span>
					</Marquee>
				</div>
				<div className="loading-marquee loading-marquee--2">
					<Marquee speed={60} direction="right">
						<span> MBA Graduate</span> <span>Fintech Builder</span>
						<span> UX Enthusiast</span> <span>Digital Craftsman</span>
						<span> MBA Graduate</span> <span>Fintech Builder</span>
					</Marquee>
				</div>
				<div className="loading-marquee loading-marquee--3">
					<Marquee speed={50}>
						<span> Digital Product Engineer</span> <span>MBA Graduate</span>
						<span> Problem Solver</span> <span>System Thinker</span>
						<span> Digital Product Engineer</span> <span>MBA Graduate</span>
					</Marquee>
				</div>
				<div className="loading-marquee loading-marquee--4">
					<Marquee speed={65} direction="right">
						<span> Coffee Drinker</span> <span>Avid Traveller</span>
						<span> Accessibility Engineer</span> <span>Side Project Builder</span>
						<span> Coffee Drinker</span> <span>Avid Traveller</span>
					</Marquee>
				</div>
				<div className="loading-marquee loading-marquee--5">
					<Marquee speed={45}>
						<span> E-Commerce Builder</span> <span>Startup Enthusiast</span>
						<span> Football Player</span> <span>Lifelong Learner</span>
						<span> E-Commerce Builder</span> <span>Startup Enthusiast</span>
					</Marquee>
				</div>
				<div className={`loading-wrap ${clicked && "loading-clicked"}`} onMouseMove={(e) => handleMouseMove(e)}>
					<div className="loading-hover"></div>
					<div className={`loading-button ${loaded && "loading-complete"}`}>
						<div className="loading-container">
							<div className="loading-content">
								<div className="loading-content-in">
									Loading <span>{percent}%</span>
								</div>
							</div>
							<div className="loading-box"></div>
						</div>
						<div className="loading-content2">
							<span>Welcome</span>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
	let percent: number = 0;

	let interval = setInterval(() => {
		if (percent <= 50) {
			const rand = Math.round(Math.random() * 5);
			percent = percent + rand;
			setLoading(percent);
		} else {
			clearInterval(interval);
			interval = setInterval(() => {
				percent = percent + Math.round(Math.random());
				setLoading(percent);
				if (percent > 91) {
					clearInterval(interval);
				}
			}, 2000);
		}
	}, 100);

	function clear() {
		clearInterval(interval);
		setLoading(100);
	}

	function loaded() {
		return new Promise<number>((resolve) => {
			clearInterval(interval);
			interval = setInterval(() => {
				if (percent < 100) {
					percent++;
					setLoading(percent);
				} else {
					resolve(percent);
					clearInterval(interval);
				}
			}, 2);
		});
	}
	return { loaded, percent, clear };
};
