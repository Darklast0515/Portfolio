"use client";

import React from "react";

/* ─── Lightbox ───────────────────────────────────────────────────────────── */
export interface LightboxProps {
    src: string;
    alt: string;
    onClose: () => void;
}

export function Lightbox({ src, alt, onClose }: LightboxProps) {
    return (
        <div
            onClick={onClose}
            style={{
                position: "fixed", inset: 0, zIndex: 9999,
                background: "rgba(0,0,0,0.88)", backdropFilter: "blur(12px)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "zoom-out", animation: "lbIn 0.22s ease",
            }}
        >
            <style>{`@keyframes lbIn { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }`}</style>

            <button
                onClick={onClose}
                aria-label="Close"
                style={{
                    position: "absolute", top: 20, right: 24,
                    background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
                    color: "#fff", borderRadius: "50%", width: 80, height: 40,
                    fontSize: 22, cursor: "pointer", display: "flex",
                    alignItems: "center", justifyContent: "center",
                    backdropFilter: "blur(6px)", zIndex: 10000,
                }}
            >×</button>

            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    maxWidth: "90vw", maxHeight: "88vh",
                    borderRadius: 16, overflow: "hidden",
                    boxShadow: "0 32px 80px rgba(0,0,0,0.7)", cursor: "default",
                }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} style={{ display: "block", maxWidth: "90vw", maxHeight: "88vh", objectFit: "contain" }} />
            </div>
        </div>
    );
}

/* ─── Zoom-hint overlay (reusable) ──────────────────────────────────────── */
export function ZoomHint() {
    return (
        <div className="zoom-hint-overlay" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.25s" }}>
            <style>{`
                .zoom-hint-overlay { background: rgba(0,0,0,0); }
                .zoom-hint-overlay:hover { background: rgba(0,0,0,0.3) !important; }
                .zoom-hint-icon { opacity:0; transform:scale(0.7); transition:opacity 0.25s, transform 0.25s; }
                .zoom-hint-overlay:hover .zoom-hint-icon { opacity:1; transform:scale(1); }
            `}</style>
            <span className="zoom-hint-icon" style={{ background: "rgba(0,0,0,0.6)", borderRadius: "50%", width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.2)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
                </svg>
            </span>
        </div>
    );
}
