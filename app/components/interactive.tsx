"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { divisions, values } from "../lib/company";
import { divisionIcons, principleIcons } from "./icons";
import { Button, Photo } from "./primitives";

const slideOrder = [3, 0, 1, 2] as const;
const number = (index: number) => String(index + 1).padStart(2, "0");

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const division = divisions[slideOrder[active]];
  const move = (delta: number) => setActive(index => (index + delta + slideOrder.length) % slideOrder.length);

  return <div className="hero-carousel" role="region" aria-label="Business division images" onKeyDown={e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1); }
  }}>
    <div className="hero-frame">
      <Photo key={division.id} source={division} priority={active === 0} className="hero-image image-enter" />
      <div className="image-tag" aria-live="polite"><span>{number(slideOrder[active])}</span><Link href={`/services#${division.id}`}>{division.title}<ArrowUpRight size={17} aria-hidden /></Link></div>
    </div>
    <div className="slide-controls">
      <span className="slide-count">{number(active)} <i /> 04</span>
      <div className="slide-dots" aria-label="Choose a slide">{slideOrder.map((id, index) => <button key={id} aria-label={divisions[id].title} aria-pressed={index === active} onClick={() => setActive(index)}><span /></button>)}</div>
      <div className="slide-arrows"><button className="icon-button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
      <button className="icon-button" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={19} /></button></div>
    </div>
  </div>;
}

export function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const division = divisions[active];
  return <div className="service-showcase">
    <div className="service-switcher" aria-label="Choose a division">
      {divisions.map((item, index) => {
        const Icon = divisionIcons[index];
        return <button key={item.id} aria-pressed={active === index} aria-controls="division-preview" onFocus={() => setActive(index)} onClick={() => setActive(index)} onPointerEnter={event => { if (event.pointerType === "mouse") setActive(index); }}>
          <span className="index-number">{number(index)}</span><Icon strokeWidth={1.55} size={23} aria-hidden />
          <strong>{index === 1 ? "Fresh & Frozen Food" : item.title}</strong><ArrowUpRight size={18} aria-hidden />
        </button>;
      })}
    </div>
    <div id="division-preview" className="division-preview">
      <Photo key={division.id} source={division} className="division-image image-enter" />
      <div className="division-caption"><h3>{division.title}</h3><p>{division.description}</p><Button href={`/services#${division.id}`} variant="light-text">Explore Service</Button></div>
    </div>
  </div>;
}

export function ServiceIndex() {
  const [active, setActive] = useState<string>("water");
  useEffect(() => {
    const sections = divisions.flatMap(d => { const el = document.getElementById(d.id); return el ? [el] : []; });
    const sync = () => {
      const line = Math.min(window.innerHeight * 0.45, 260);
      const visible = sections.filter(section => section.getBoundingClientRect().top <= line).at(-1);
      setActive(visible?.id ?? "water");
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => { window.removeEventListener("scroll", sync); window.removeEventListener("resize", sync); };
  }, []);
  return <nav className="sticky-index" aria-label="Service sections"><div className="wrap">
    {divisions.map((d, index) => <Link key={d.id} href={`#${d.id}`} aria-current={active === d.id ? "location" : undefined}><small>{number(index)}</small>{d.short}</Link>)}
  </div></nav>;
}

export function Values() {
  const [active, setActive] = useState(0);
  const Icon = principleIcons[active];
  return <div className="values-layout">
    <div className="value-preview" aria-live="polite"><Icon size={40} strokeWidth={1.4} aria-hidden /><h3>{values[active].title}</h3><p>{values[active].text}</p></div>
    <div className="value-list">{values.map((v, i) => <button key={v.title} aria-pressed={active === i} onClick={() => setActive(i)}><span>{number(i)}</span>{v.title}<ArrowUpRight size={20} aria-hidden /></button>)}</div>
  </div>;
}

export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return <motion.div initial={false} whileInView={reduced ? undefined : { y: [12, 0] }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
