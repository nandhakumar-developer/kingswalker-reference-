"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { divisions, navigation } from "../lib/company";
import { Brand, Button } from "./primitives";
import { divisionIcons } from "./icons";

export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const menuRoot = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const scroll = () => setCompact(window.scrollY > 32);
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

  return <header className={`header ${compact ? "compact" : ""}`}>
    <div className="wrap header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(({ href, label }) => href === "/services" ?
          <div className="nav-service" key={href} ref={menuRoot} onKeyDown={event => {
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
      <div className="header-quote"><Button href="/contact#enquiry">Get a Quote</Button></div>
      <button className="icon-button hamburger" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu size={25} /></button>
    </div>
    <dialog ref={dialog} className="mobile-dialog" aria-label="Mobile navigation" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="drawer">
        <div className="drawer-top"><Brand /><button className="icon-button" aria-label="Close navigation" onClick={() => dialog.current?.close()}><X /></button></div>
        <nav aria-label="Mobile navigation" onClick={event => { if ((event.target as HTMLElement).closest("a")) dialog.current?.close(); }}>
          {navigation.map(({ href, label }) => <div key={href} className="drawer-row">
            <Link href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
            {href === "/services" && <details><summary>Business divisions <ChevronDown size={17} /></summary>{divisions.map(d => <Link key={d.id} href={`/services#${d.id}`}>{d.short}</Link>)}</details>}
          </div>)}
          <Button href="/contact#enquiry">Get a Quote</Button>
        </nav>
      </div>
    </dialog>
  </header>;
}
