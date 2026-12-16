"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedButton } from "@/components/ui/animated-button";
import { divisions, values } from "../lib/company";
import { divisionIcons, principleIcons } from "./icons";
import { Photo } from "./primitives";

const number = (index: number) => String(index + 1).padStart(2, "0");

export function ServiceShowcase({ heading }: { heading: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const division = divisions[active];
  return <div className="service-showcase">
    <div>
      {heading}
      <div className="service-switcher" aria-label="Choose a division">
        {divisions.map((item, index) => {
          const Icon = divisionIcons[index];
          return <button key={item.id} aria-pressed={active === index} aria-controls="division-preview" onFocus={() => setActive(index)} onClick={() => setActive(index)} onPointerEnter={event => { if (event.pointerType === "mouse") setActive(index); }}>
            <span className="index-number">{number(index)}</span><Icon strokeWidth={1.55} size={23} aria-hidden />
            <strong>{index === 1 ? "Fresh & Frozen Food" : item.title}</strong>
            <span className="division-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span>
          </button>;
        })}
      </div>
    </div>
    <div id="division-preview" className="division-preview">
      <div className="division-media">
        {divisions.map((item, index) => (
          <div key={item.id} className="division-slide" aria-hidden={active !== index}>
            <Photo source={item} className="division-photo" />
          </div>
        ))}
      </div>
      <div className="division-caption">
        <div aria-live="polite" aria-atomic="true">
          <div key={division.id} className="division-copy">
            <h3>{division.title}</h3>
            <p>{division.description}</p>
          </div>
        </div>
        <AnimatedButton href={`/services#${division.id}`} size="sm">
          Explore Service
        </AnimatedButton>
      </div>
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
