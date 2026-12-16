"use client";

import { useEffect } from "react";
import Lenis from "lenis";

function reveal(element: Element) {
  const type = element.getAttribute("data-reveal");
  const style = getComputedStyle(element);
  const easing = style.getPropertyValue("--ease-premium").trim();
  const isMedia = type === "media";
  const isText = type === "text";

  if (!element.matches(":focus-within")) {
    element.animate([
      { opacity: isMedia ? .84 : isText ? .8 : .78, translate: isMedia ? "none" : isText ? "0 6px" : "0 8px" },
      { opacity: 1, translate: isMedia ? "none" : "0 0" },
    ], {
      duration: isMedia ? 800 : 640,
      delay: Number.parseFloat(style.getPropertyValue("--reveal-delay")) || 0,
      easing,
      fill: "backwards",
    });
  }

  if (isMedia) {
    element.querySelectorAll<HTMLImageElement>(".photo > img").forEach((image) => {
      image.animate([{ scale: 1.08 }, { scale: 1 }], {
        duration: 950,
        delay: image.parentElement?.classList.contains("layer-detail") ? 100 : 0,
        easing,
        fill: "backwards",
      });
    });
  }
}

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
    if (!("IntersectionObserver" in window) || typeof Element.prototype.animate !== "function") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealed = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealed.add(entry.target);
        observer.unobserve(entry.target);
        if (!reducedMotion.matches) reveal(entry.target);
      }
    }, { rootMargin: "0px 0px -28px", threshold: 0 });

    const selector = "[data-reveal]";
    const observe = (element: Element) => {
      if (!revealed.has(element)) observer.observe(element);
    };
    const observeChildren = (root: ParentNode) => {
      root.querySelectorAll(selector).forEach(observe);
    };
    observeChildren(document);

    const additions = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(selector)) observe(node);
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
