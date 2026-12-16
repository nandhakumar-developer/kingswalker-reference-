"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function ScrollReveals() {
  useEffect(() => {
    const smoothWheel = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let lenis: Lenis | undefined;
    const update = () => {
      lenis?.destroy();
      lenis = smoothWheel.matches ? new Lenis({
        autoRaf: true,
        lerp: 0.11,
        allowNestedScroll: true,
        prevent: (node) => node.matches("dialog"),
        stopInertiaOnNavigate: true,
      }) : undefined;
    };

    update();
    smoothWheel.addEventListener("change", update);
    return () => {
      smoothWheel.removeEventListener("change", update);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -28px", threshold: 0 });

    const selector = "[data-reveal]:not([data-revealed])";
    const observeChildren = (root: ParentNode) => {
      root.querySelectorAll(selector).forEach((element) => observer.observe(element));
    };
    observeChildren(document);

    const additions = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(selector)) observer.observe(node);
          observeChildren(node);
        }
      }
    });
    const main = document.getElementById("main");
    if (main) additions.observe(main, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      additions.disconnect();
    };
  }, []);

  return null;
}
