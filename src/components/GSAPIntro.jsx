import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import SplitType from "split-type";

export default function GSAPIntro({ onComplete }) {
    const rootRef = useRef(null);
    const dotRef = useRef(null);
    const lineRef = useRef(null);
    const headlineRef = useRef(null);
    const sublineRef = useRef(null);
    const overlayRef = useRef(null);

    useEffect(() => {
        const root = rootRef.current;
        const dot = dotRef.current;
        const line = lineRef.current;
        const headline = headlineRef.current;
        const subline = sublineRef.current;
        const overlay = overlayRef.current;

        const headlineSplit = new SplitType(headline, { types: "chars", tagName: "span" });
        const sublineSplit = new SplitType(subline, { types: "chars", tagName: "span" });

        const timeline = gsap.timeline({
            defaults: { ease: "power3.out" }
        });

        timeline
            .set([dot, line, headlineSplit.chars, sublineSplit.chars, overlay], { opacity: 0 })
            .set(dot, { scale: 0, x: 0, y: 0 })
            .set(line, { scaleX: 0, scaleY: 0.02, x: 0, y: 0 })
            .set(headlineSplit.chars, { y: 20, opacity: 0 })
            .set(sublineSplit.chars, { y: 30, opacity: 0 })
            .set(overlay, { opacity: 0 })

            // Dot appears and glows
            .to(dot, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" })

            // Dot stretches into line
            .to(dot, { scaleX: 8, scaleY: 0.1, duration: 0.6, ease: "power2.inOut" }, 0.8)

            // Line morphs to reveal "Abu Hanifa"
            .to(line, { scaleX: 1, scaleY: 1, opacity: 1, duration: 0.4, ease: "power2.out" }, 1.2)
            .to(headlineSplit.chars, {
                y: 0,
                opacity: 1,
                stagger: 0.08,
                duration: 0.6,
                ease: "power3.out"
            }, 1.4)

            // "SUPER MARKET" reveals
            .to(sublineSplit.chars, {
                y: 0,
                opacity: 1,
                stagger: 0.04,
                duration: 0.8,
                ease: "power3.out"
            }, 2.2)

            // Massive cinematic zoom
            .to(headline, {
                scale: 18,
                duration: 1.6,
                ease: "power4.inOut",
                transformOrigin: "center center"
            }, 3.4)

            // Background turns white during zoom
            .to(root, {
                backgroundColor: "#ffffff",
                duration: 0.9,
                ease: "power2.out"
            }, 4.1)

            // Text becomes white for seamless flash
            .to(headline, {
                color: "#ffffff",
                duration: 0.4
            }, 4.15)

            // Full white flash overlay
            .to(overlay, {
                opacity: 1,
                backgroundColor: "#ffffff",
                duration: 0.25,
                ease: "power1.out",
                onComplete: () => {
                    if (onComplete) onComplete();
                }
            }, 4.6)

        return () => {
            headlineSplit.revert();
            sublineSplit.revert();
            timeline.kill();
        };
    }, [onComplete]);

    return (
        <div
            ref={rootRef}
            className="intro-root fixed inset-0 z-[1000] overflow-hidden bg-[#07160d] text-white flex items-center justify-center"
            style={{
                minHeight: "100vh",
                transformOrigin: "center center"
            }}
        >
            <div
                ref={overlayRef}
                className="absolute inset-0 bg-[#0a2a1b] opacity-0"
            />

            <div className="relative z-10 text-center">
                {/* Glowing dot */}
                <div
                    ref={dotRef}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-emerald-400 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.8)]"
                />

                {/* Morphing line */}
                <div
                    ref={lineRef}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_20px_rgba(34,197,94,0.6)]"
                    style={{ width: "300px" }}
                />

                {/* Main headline */}
                <h1
                    ref={headlineRef}
                    className="text-6xl md:text-8xl font-black text-white drop-shadow-[0_20px_80px_rgba(255,255,255,0.15)] mb-4"
                    style={{ fontFamily: "serif" }}
                >
                    Abu Hanifa
                </h1>

                {/* Subline */}
                <p
                    ref={sublineRef}
                    className="text-xl md:text-2xl font-semibold uppercase tracking-[0.2em] text-emerald-300"
                >
                    SUPER MARKET
                </p>
            </div>
        </div>
    );
}
