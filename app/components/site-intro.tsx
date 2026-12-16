"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function SiteIntro({ logo }: { logo: string }) {
  const backdrop = useRef<HTMLDivElement>(null);
  const emblem = useRef<HTMLImageElement>(null);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const background = backdrop.current;
    const image = emblem.current;
    if (!background || !image || typeof image.animate !== "function") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const target = document.querySelector<HTMLImageElement>(".header-inner .brand img");
    const start = image.getBoundingClientRect();
    const end = target?.getBoundingClientRect();
    const canDock = end && end.width > 0 && end.bottom > 0;
    const travel = canDock
      ? `translate(${end.x + (end.width - start.width) / 2 - start.x}px, ${end.y + (end.height - start.height) / 2 - start.y}px) scale(${end.width / start.width})`
      : "scale(.85)";

    const logoMotion = image.animate([
      { transform: "scale(.9)", easing: "ease-out" },
      { offset: .28, transform: "scale(1)", easing: "cubic-bezier(.25,.75,.25,1)" },
      { transform: travel, opacity: canDock ? 1 : 0 },
    ], { duration: 960, fill: "forwards" });
    const fade = background.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: 270, duration: 550, easing: "ease-in-out", fill: "forwards",
    });
    const navLogo = canDock ? target?.animate([{ opacity: 0 }, { opacity: 0 }], 960) : undefined;
    void logoMotion.finished.then(() => setComplete(true), () => {});

    return () => {
      logoMotion.cancel();
      fade.cancel();
      navLogo?.cancel();
    };
  }, []);

  if (complete) return null;

  return <div className="site-intro" aria-hidden="true">
    <div className="site-intro-backdrop" ref={backdrop} />
    <Image ref={emblem} src={logo} width={160} height={160} alt="" preload unoptimized />
  </div>;
}
