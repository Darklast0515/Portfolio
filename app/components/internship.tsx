"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import DepthCarousel from "./styles/depthCarousel";
import { Lightbox, ZoomHint } from "./styles/lightbox";
import TextType from "./styles/textType";

/* ─── Hook: detect mobile viewport ──────────────────────────────────────── */
function useIsMobile(breakpoint = 768) {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
        setIsMobile(mq.matches);
        const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
    }, [breakpoint]);
    return isMobile;
}

/* ─── Company banner images ──────────────────────────────────────────────── */
const companyBanners = [
    { src: "/VTF.png", alt: "Virtualtech Frontier Logo" },
    { src: "/vtf2.png", alt: "Virtualtech Frontier Banner" },
];

/* ─── BannerCarousel ─────────────────────────────────────────────────────── */
function BannerCarousel({
    slides,
    height = 260,
    autoplayDelay = 4000,
    onImageClick,
}: {
    slides: { src: string; alt: string }[];
    height?: number;
    autoplayDelay?: number;
    onImageClick?: (src: string) => void;
}) {
    const [current, setCurrent] = useState(0);
    const [animating, setAnimating] = useState(false);
    const [direction, setDirection] = useState<"left" | "right">("right");
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const total = slides.length;

    const go = useCallback(
        (next: number, dir: "left" | "right") => {
            if (animating) return;
            setDirection(dir);
            setAnimating(true);
            setTimeout(() => {
                setCurrent((next + total) % total);
                setAnimating(false);
            }, 420);
        },
        [animating, total]
    );

    const prev = () => go(current - 1, "left");
    const next = () => go(current + 1, "right");

    /* auto-play */
    useEffect(() => {
        timerRef.current = setTimeout(() => go(current + 1, "right"), autoplayDelay);
        return () => { if (timerRef.current) clearTimeout(timerRef.current); };
    }, [current, autoplayDelay, go]);

    /* slide-in/out transform based on direction */
    const incoming = direction === "right" ? "translateX(100%)" : "translateX(-100%)";
    const outgoing = direction === "right" ? "translateX(-100%)" : "translateX(100%)";

    return (
        <div style={{ position: "relative", width: "100%", height, overflow: "hidden", borderRadius: 20 }}>
            {/* Slides */}
            {slides.map((slide, i) => {
                const isActive = i === current;
                const isLeaving = animating && isActive;
                const isEntering = animating && i === (direction === "right" ? (current + 1) % total : (current - 1 + total) % total);

                return (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            inset: 0,
                            transition: "transform 0.42s cubic-bezier(0.77,0,0.175,1), opacity 0.42s",
                            transform: isLeaving ? outgoing : isEntering ? "translateX(0)" : isActive ? "translateX(0)" : incoming,
                            opacity: isActive || isEntering ? 1 : 0,
                            zIndex: isActive ? 2 : isEntering ? 1 : 0,
                        }}
                    >
                        <Image
                            src={slide.src}
                            alt={slide.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 80vw"
                            style={{ objectFit: "cover", objectPosition: "center" }}
                            priority={i === 0}
                            loading={i === 0 ? "eager" : "lazy"}
                        />
                        {/* subtle gradient overlay & zoomhint */}
                        <div
                            onClick={() => onImageClick?.(slide.src)}
                            style={{
                                position: "absolute", inset: 0,
                                background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.45) 100%)",
                                cursor: "zoom-in"
                            }}
                        >
                            <ZoomHint />
                        </div>
                    </div>
                );
            })}

            {/* Prev / Next buttons */}
            {total > 1 && (
                <>
                    <button onClick={prev} aria-label="Previous slide" style={btnStyle("left")}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                    </button>
                    <button onClick={next} aria-label="Next slide" style={btnStyle("right")}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                </>
            )}

            {/* Dot indicators */}
            {total > 1 && (
                <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6, zIndex: 10 }}>
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            aria-label={`Go to slide ${i + 1}`}
                            onClick={() => go(i, i > current ? "right" : "left")}
                            style={{
                                width: i === current ? 22 : 7,
                                height: 7,
                                borderRadius: 999,
                                background: i === current ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.35)",
                                border: "none",
                                cursor: "pointer",
                                padding: 0,
                                transition: "width 0.3s, background 0.3s",
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

function btnStyle(side: "left" | "right"): React.CSSProperties {
    return {
        position: "absolute",
        top: "50%",
        [side]: 12,
        transform: "translateY(-50%)",
        zIndex: 10,
        width: 36,
        height: 36,
        borderRadius: "50%",
        background: "rgba(0,0,0,0.45)",
        border: "1px solid rgba(255,255,255,0.18)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        backdropFilter: "blur(6px)",
        transition: "background 0.2s, transform 0.2s",
    };
}

/* ─── Project data ───────────────────────────────────────────────────────── */
const projects = [
    {
        images: [
            { image: "/uobxvtf.png", alt: "UOB x VTF" },
            { image: "/uobxvtf2.png", alt: "UOB x VTF 2" },
            { image: "/uobxvtf3.png", alt: "UOB x VTF 3" },
            { image: "/webflow.png", alt: "Webflow" },
        ],
        title: "UOB x VTF",
        description:
            "The collaboration between UOB and VTF to engage with the clients and students",
        tags: ["Webflow", "Grid", "Element animations"],
    },
    {
        images: [
            { image: "/tza.png", alt: "TZA 1" },
            { image: "/tza2.png", alt: "TZA 2" },
        ],
        title: "TZA Landing Page",
        description:
            "It was an honor to contribute the landing development for the collaboration with Tengku Zafrul Aziz, Former Minister of Finance, Malaysia. However this landing page is mainly engaging with chinese audience.",
        tags: ["React", "Next.js", "JavaScript XML(.jsx)", "Tailwind CSS", "Vercel"],
    },
    {
        images: [
            { image: "/hp-elevate.png", alt: "HP Elevate" },
            { image: "/hp-rover.png", alt: "HP Rover" },
            { image: "/hp-rover2.png", alt: "HP Rover2" },
        ],
        title: "Hewlett-Packard (HP)",
        description:
            "Contributed to developing frontend UI page with Hewlett-Packard to engage with clients and HP Partners.",
        tags: ["React", "TypeScript XML(.tsx)", "Next.js", "Tailwind CSS"],
    },
];

/* ─── Main section ───────────────────────────────────────────────────────── */
export default function Internship() {
    const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
    const isMobile = useIsMobile();

    /* ── Mobile-friendly carousel settings ── */
    const carouselProps = isMobile
        ? {
              cardWidth: 260,
              cardHeight: 180,
              depth: 40,
              spread: 30,
              tilt: 8,
              visibleCards: 2,
              blur: 0,          // skip GPU blur on mobile
              falloff: 0.3,
              duration: 300,
          }
        : {
              cardWidth: 550,
              cardHeight: 280,
              depth: 100,
              spread: 80,
              tilt: 18,
              visibleCards: 3,
              blur: 12,
              falloff: 0.25,
              duration: 400,
          };

    return (
        <section style={styles.section}>
            <TextType text={["Internship"]} />
            {/* ── Company Banner Carousel ── */}
            <BannerCarousel
                slides={companyBanners}
                height={isMobile ? 220 : 400}
                autoplayDelay={4500}
                onImageClick={(src) => setLightboxSrc(src)}
            />

            {/* ── Company name + role (below banner) ── */}
            <div style={styles.header}>
                <div>
                    <h1 style={styles.company}>Virtualtech Frontier</h1>
                    <p style={styles.role}>Frontend Developer Intern</p>
                </div>
            </div>

            {/* Company Description */}
            <p style={styles.about}>
                "At Virtualtech Frontier, we are proud to introduce the{" "}
                <strong>Virtualization of Things</strong>. Whatever the event, we
                transform it into a unique virtual experience — covering Virtual
                Events, Metaverse-as-a-Service, Augmented Reality, Virtual Reality,
                and Multimedia Production services."
            </p>

            {/* Contributed Projects */}
            <h2 style={styles.sectionTitle}>Contributed Projects</h2>

            {/* Single-column full-width card list */}
            <div style={styles.list}>
                {projects.map((project, i) => (
                    <div key={i} style={styles.card}>
                        {/* ── TOP: Depth Carousel ── */}
                        <div style={{ ...styles.carouselWrap, height: isMobile ? 220 : 320 }}>
                            <DepthCarousel
                                items={project.images}
                                {...carouselProps}
                                radius={14}
                                tiltDirection="right"
                                perspective={1200}
                                autoplay={false}
                                loop
                                ease="power3.out"
                                autoplayDelay={3000}
                                showControls
                                showIndicators
                                tint="#05060a"
                                onActiveCardClick={(idx, item) => setLightboxSrc(item.image)}
                            />
                        </div>

                        {/* ── BOTTOM: Description ── */}
                        <div style={styles.cardBody}>
                            <h3 style={styles.cardTitle}>{project.title}</h3>
                            <p style={styles.cardDesc}>{project.description}</p>
                            <div style={styles.tags}>
                                {project.tags.map((tag) => (
                                    <span key={tag} style={styles.tag}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Lightbox */}
            {lightboxSrc && (
                <Lightbox
                    src={lightboxSrc}
                    alt="Internship project/banner image"
                    onClose={() => setLightboxSrc(null)}
                />
            )}
        </section>
    );
}

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const styles: Record<string, React.CSSProperties> = {
    section: {
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
    },

    /* ── header ── */
    header: {
        display: "flex",
        alignItems: "center",
        gap: "1.25rem",
    },
    company: {
        margin: 0,
        fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
        fontWeight: 700,
        letterSpacing: "-0.02em",
        color: "#fff",
    },
    role: {
        margin: "0.2rem 0 0",
        fontSize: "0.9rem",
        color: "rgba(255,255,255,0.5)",
        fontWeight: 400,
    },

    /* ── about text ── */
    about: {
        margin: 0,
        fontSize: "0.95rem",
        lineHeight: 1.7,
        color: "rgba(255,255,255,0.7)",
        maxWidth: 720,
    },

    /* ── section title ── */
    sectionTitle: {
        margin: "0.5rem 0 0",
        fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
        fontWeight: 600,
        color: "#fff",
        letterSpacing: "-0.01em",
    },

    /* ── single-column card list ── */
    list: {
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        width: "100%",
    },

    /* ── individual card (full width, vertical layout) ── */
    card: {
        width: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 20,
        overflow: "hidden",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
    },

    /* ── carousel wrapper (top half of card) ── */
    carouselWrap: {
        width: "100%",
        height: 320,
        position: "relative",
        background: "rgba(0,0,0,0.3)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        overflow: "hidden",
    },

    /* ── card body (bottom half) ── */
    cardBody: {
        padding: "1.25rem 1.5rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.6rem",
    },
    cardTitle: {
        margin: 0,
        fontSize: "1.1rem",
        fontWeight: 700,
        color: "#fff",
    },
    cardDesc: {
        margin: 0,
        fontSize: "0.875rem",
        lineHeight: 1.7,
        color: "rgba(255,255,255,0.62)",
    },

    /* ── tags ── */
    tags: {
        display: "flex",
        flexWrap: "wrap",
        gap: "0.4rem",
        marginTop: "0.25rem",
    },
    tag: {
        fontSize: "0.75rem",
        fontWeight: 500,
        padding: "0.22rem 0.6rem",
        borderRadius: 999,
        background: "white",
        color: "rgba(139, 92, 246, 1.0) ",
        border: "1px solid rgba(199, 210, 254, 1)",
        letterSpacing: "0.03em",
    },
};
