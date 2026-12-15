"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { divisions, navigation } from "../lib/company";
import { Brand, Button } from "./primitives";
import { AnimatedButton } from "@/components/ui/animated-button";
import { divisionIcons } from "./icons";

const headerLinks = navigation.filter(link => link.href !== "/contact");

export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const menuRoot = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);

  const closeDialog = () => {
    const current = dialog.current;
    if (!current?.open || current.dataset.closing === "true") return;
    current.dataset.closing = "true";
    closeTimer.current = setTimeout(() => {
      current.close();
      delete current.dataset.closing;
      closeTimer.current = null;
    }, 500);
  };

  useEffect(() => {
    let previousY = window.scrollY;
    const scroll = () => {
      const currentY = window.scrollY;
      setCompact(currentY > 32);
      if (currentY <= 80) setHidden(false);
      else if (Math.abs(currentY - previousY) > 6) setHidden(currentY > previousY);
      previousY = currentY;
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRoot.current?.contains(event.target)) setExpanded(false);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    return () => { window.removeEventListener("scroll", scroll); document.removeEventListener("pointerdown", outside); };
  }, []);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 951px)");
    const resize = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener("change", resize);
    return () => desktop.removeEventListener("change", resize);
  }, []);

  return <header className={`header ${compact ? "compact" : ""} ${hidden && !dialog.current?.open ? "header-hidden" : ""}`}>
    <div className="wrap header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {headerLinks.map(({ href, label }) => href === "/services" ?
          <div className="nav-service" key={href} ref={menuRoot}
            onPointerEnter={event => { if (event.pointerType === "mouse") setExpanded(true); }}
            onPointerLeave={event => { if (event.pointerType === "mouse" && !menuRoot.current?.contains(document.activeElement)) setExpanded(false); }}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false); }}
            onKeyDown={event => {
            if (event.key === "Escape" && expanded) { setExpanded(false); trigger.current?.focus(); }
          }}>
            <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setExpanded(false)}>{label}</Link>
            <button ref={trigger} className="menu-toggle" type="button" aria-label="Business divisions" aria-expanded={expanded} aria-controls="mega-menu" onClick={() => setExpanded(!expanded)}><ChevronDown size={15} /></button>
            <div id="mega-menu" className="mega" hidden={!expanded}>
              {divisions.map((division, index) => {
                const Icon = divisionIcons[index];
                return <Link key={division.id} href={`/services#${division.id}`} onClick={() => setExpanded(false)}>
                  <Icon size={26} strokeWidth={1.6} aria-hidden /><span><strong>{division.title}</strong><small>{division.description}</small></span><ArrowUpRight size={17} aria-hidden />
                </Link>;
              })}
            </div>
          </div> :
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
      </nav>
      <div className="header-quote"><AnimatedButton href="/contact#enquiry" size="sm">Contact Now</AnimatedButton></div>
      <button className="hamburger" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu size={25} strokeWidth={1.8} /></button>
    </div>
    <dialog ref={dialog} className="mobile-dialog" aria-label="Mobile navigation" onCancel={event => { event.preventDefault(); closeDialog(); }} onClick={event => { if (event.target === event.currentTarget) closeDialog(); }}>
      <div className="drawer">
        <div className="drawer-top"><Brand /><button className="icon-button" aria-label="Close navigation" onClick={closeDialog}><X /></button></div>
        <nav aria-label="Mobile navigation" onClick={event => { if ((event.target as HTMLElement).closest("a")) closeDialog(); }}>
          {headerLinks.flatMap(({ href, label }) => [
            { href, label, division: false },
            ...(href === "/services" ? divisions.map(d => ({
              href: `/services#${d.id}`, label: d.short, division: true,
            })) : []),
          ]).map(({ href, label, division }, index) =>
            <Link key={href} href={href} className={division ? "drawer-link division-link" : "drawer-link"}
              aria-current={pathname === href ? "page" : undefined} style={{ animationDelay: `${140 + index * 110}ms` }}>
              <span>{label}</span><ArrowUpRight size={17} aria-hidden />
            </Link>)}
          <Button href="/contact#enquiry">Contact Now</Button>
        </nav>
      </div>
    </dialog>
  </header>;
}
