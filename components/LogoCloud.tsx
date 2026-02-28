"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

import { viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

export function LogoCloud() {
    const didTrackSection = useRef(false);
    const logos = [
        { type: "image", alt: "PermiPro", src: "/permi.png" },
        { type: "text", text: "CoachlyCRM", src: "https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.coachlycrm.com/&size=64" },
        { type: "image", alt: "Mosaic", src: "/mosaic.png" },
        { type: "image", alt: "Torvo", src: "/torvo.png" },
        { type: "image", alt: "RoomRevamp", src: "/logoroomrevamp.svg" },
        { type: "image", alt: "Speaklane", src: "/speaklane.png" },
        { type: "text", text: "Cold Case Game Kits", src: "https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.coldcasegamekits.com/&size=64", class: "font-heading text-lg font-semibold tracking-tight text-foreground hidden sm:block" },
    ];

    return (
        <motion.div
            className="bg-background py-16 sm:py-24 border-y border-border overflow-hidden"
            viewport={viewportConfig}
            onViewportEnter={() => {
                if (didTrackSection.current) return;
                didTrackSection.current = true;
                trackMarketingEvent("marketing_section_viewed", { section: "logo_cloud" });
            }}
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="text-center text-sm font-semibold text-text-secondary tracking-wide uppercase">
                    Powering SEO & content pipelines for fast-growing SaaS
                </h2>

                {/* Scrolling container */}
                <div className="mt-10 flex overflow-hidden group relative">

                    {/* Gradient masking for smooth fade edges */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background to-transparent z-10" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background to-transparent z-10" />

                    {/* Marquee track */}
                    <div className="flex w-max animate-marquee group-hover:pause">
                        {[...Array(2)].map((_, i) => (
                            <div key={i} className="flex shrink-0 space-x-12 px-6">
                                {logos.map((logo, index) => (
                                    <div key={index} className="flex items-center justify-center shrink-0 opacity-60 grayscale transition-all hover:grayscale-0 hover:opacity-100">
                                        {logo.type === "image" ? (
                                            <img
                                                alt={logo.alt}
                                                src={logo.src}
                                                className="h-9 w-auto object-contain"
                                            />
                                        ) : (
                                            <div className="flex items-center gap-2.5">
                                                <img
                                                    src={logo.src}
                                                    alt={`${logo.text} logo`}
                                                    className="w-7 h-7 rounded-md shadow-sm ring-1 ring-border/50"
                                                />
                                                <span className={`text-xl font-bold tracking-tight text-foreground ${logo.class}`} style={{ fontFamily: "var(--font-outfit)" }}>
                                                    {logo.text}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
