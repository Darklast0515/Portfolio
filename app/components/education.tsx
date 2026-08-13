"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "./styles/carousel";
import GradientCard from "./styles/card";
import { Lightbox, ZoomHint } from "./styles/lightbox";
import TextType from "./styles/textType";

/* ─── Side panel ─────────────────────────────────────────────────────────── */
function SidePanel({ imageSrc, imageAlt, rowCount, mobileVisible }: {
    imageSrc: string; imageAlt: string; rowCount: number; mobileVisible?: boolean;
}) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div style={{
                gridRow: mobileVisible ? undefined : `1 / ${rowCount + 1}`,
                display: "flex", flexDirection: "column",
            }}>
                <div
                    onClick={() => setOpen(true)}
                    role="button" tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && setOpen(true)}
                    style={{
                        flex: 1, borderRadius: 24, overflow: "hidden",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        backdropFilter: "blur(10px)",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
                        position: "relative", cursor: "zoom-in",
                        transition: "border-color 0.25s, box-shadow 0.25s",
                        minHeight: mobileVisible ? 360 : undefined,
                    }}
                    onMouseEnter={(e) => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.28)";
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 48px rgba(0,0,0,0.55)";
                    }}
                    onMouseLeave={(e) => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.1)";
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.35)";
                    }}
                >
                    <Image src={imageSrc} alt={imageAlt} fill
                        style={{ objectFit: mobileVisible ? "contain" : "cover", objectPosition: "center" }}
                        sizes="(max-width:1024px) 90vw, 30vw" priority
                    />
                    <ZoomHint />
                </div>
            </div>

            {open && <Lightbox src={imageSrc} alt={imageAlt} onClose={() => setOpen(false)} />}
        </>
    );
}

/* ─── Project card ───────────────────────────────────────────────────────── */
function ProjectCard({ project }: {
    project: { title: string; description: string; images: string[]; tags: string[]; }
}) {
    const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

    return (
        <>
            <GradientCard>
                <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-stretch">
                    {/* Carousel */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-center">
                        <Carousel className="w-full relative group">
                            <CarouselContent>
                                {project.images.map((img, i) => (
                                    <CarouselItem key={i}>
                                        <div
                                            className="relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-950/40 border border-white/10"
                                            onClick={() => setLightboxSrc(img)}
                                            style={{ cursor: "zoom-in" }}
                                        >
                                            <Image
                                                src={img}
                                                alt={`${project.title} ${i + 1}`}
                                                fill
                                                className="object-cover transition-transform duration-500"
                                                sizes="(max-width:768px) 100vw, 40vw"
                                                priority
                                            />
                                            <ZoomHint />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious
                                className="absolute left-3 inset-y-0 my-auto rounded-full
                                !bg-black !text-white !border-white
                                disabled:!bg-transparent disabled:!border-transparent disabled:!text-transparent
                                hover:!bg-black/90"
                            />

                            <CarouselNext
                                className="absolute right-3 inset-y-0 my-auto rounded-full
                                !bg-black !text-white !border-white
                                disabled:!bg-transparent disabled:!border-transparent disabled:!text-transparent
                                hover:!bg-black/90"
                            />
                        </Carousel>
                    </div>

                    {/* Text */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-between py-2 text-left">
                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-3">{project.title}</h3>
                            <p className="text-zinc-300 text-sm leading-relaxed mb-6">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="px-2.5 py-1 text-xs font-medium rounded-full bg-white border border-indigo-200 text-violet-500">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </GradientCard>

            {lightboxSrc && <Lightbox src={lightboxSrc} alt={project.title} onClose={() => setLightboxSrc(null)} />}
        </>
    );
}

/* ─── Main ───────────────────────────────────────────────────────────────── */
export default function Education() {
    const projects = [
        {
            title: "CRM Mobile-based Software System",
            description: "A final year project where I contribute and coordinated the development based on a real client's requirements. The CRM system helps a fertilizer company manage large-scale customer and sales data. Features include data creation and management, sales trend visualization, forecasting and database import. (Some screenshots are censored due to client data privacy.)",
            images: ["/crm1.png", "/crm2.png"],
            tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "PHPMyAdmin"],
        },
        {
            title: "Court Booking Management System",
            description: "A full-stack court reservation system developed individually during my university studies. It allows users to book courts, manage reservations, and check real-time availability. The system also includes secure user authentication, email verification, and a user-friendly dashboard.",
            images: ["/court1.png", "/court2.png", "/court3.png", "/court4.png"],
            tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "PHPMyAdmin", "AJAX"],
        },
        {
            title: "IoT Project - Individual",
            description: "An individual IoT system built from scratch to automatically control a fan based on temperature readings.Sensor data is stored locally and displayed through a Raspberry Pi virtual machine. When the temperature exceeds the threshold, the fan activates automatically.<br>Components: Arduino Uno, Raspberry Pi VM, DHT11, L298N, DC motor, LCD I2C, potentiometer.",
            images: ["/iot_indi.jpg", "/iot_indi2.jpg"],
            tags: ["C++", "ArduinoIDE", "Mosquito MQTT", "Python", "PostgreSQL"],
        },
        {
            title: "IoT Project - Group",
            description: "As the team leader, I guided the development of a fully functional smart home prototype. Each section of the house reacts automatically based on sensor inputs and user actions. All collected data is stored in PostgreSQL and displayed on ThingsBoard via MQTT. Users can also remotely control sensors and devices using RPC commands.",
            images: ["/iot_grp.jpg", "/iot_grp2.jpg"],
            tags: ["C++", "ArduinoIDE", "Mosquito MQTT", "Python", "PostgreSQL", "RPC", "ThingsBoard"],
        },
    ];

    const sidePanelImage = { alt: "Side panel image" };

    return (
        /*
         * Negative-margin trick: escapes the parent max-w-5xl,
         * then re-centres itself at 90vw on mobile and 80vw on desktop.
         */
        <div
            className="[--edu-w:90vw] lg:[--edu-w:80vw]"
            style={{
                width: "var(--edu-w)",
                marginLeft: "calc((var(--edu-w) - 100%) / -2)",
                marginRight: "calc((var(--edu-w) - 100%) / -2)",
            }}
        >
            <TextType text={["Education"]} />

            {/* ── Mobile: side panel image on top, then projects ── */}
            <div className="flex flex-col gap-8 lg:hidden justify-center ">
                <SidePanel
                    imageSrc="/inti.png"
                    imageAlt={sidePanelImage.alt}
                    rowCount={1}
                    mobileVisible
                />
                {projects.map((project, idx) => (
                    <ProjectCard key={idx} project={project} />
                ))}
            </div>

            {/* ── Desktop: left panel + right project stack ── */}
            <div
                className="hidden lg:grid"
                style={{
                    gridTemplateColumns: "minmax(0, 4fr) minmax(0, 6fr)",
                    gap: "2rem",
                    alignItems: "stretch",
                }}
            >
                {/* Side panel spans all project rows */}
                <SidePanel
                    imageSrc="/inti5.png"
                    imageAlt={sidePanelImage.alt}
                    rowCount={projects.length}
                />

                {/* Project cards — each explicitly in column 2 */}
                {projects.map((project, idx) => (
                    <div key={idx} style={{ gridColumn: 2 }}>
                        <ProjectCard project={project} />
                    </div>
                ))}
            </div>
        </div>
    );
}