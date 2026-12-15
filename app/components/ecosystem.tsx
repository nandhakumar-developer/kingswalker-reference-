import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { divisions } from "../lib/company";
import { divisionIcons } from "./icons";

export function Ecosystem() {
  return <div className="ecosystem">
    <svg viewBox="0 0 720 300" preserveAspectRatio="none" aria-hidden="true"><path d="M120 58H245L360 150 475 58H600M120 242H245L360 150 475 242H600" /></svg>
    <span className="ecosystem-core">Kings Walker</span>
    {divisions.map((d, i) => {
      const Icon = divisionIcons[i];
      return (
        <Link className={`ecosystem-node node-${d.id}`} key={d.id} href={`/services#${d.id}`}>
          <Icon size={22} strokeWidth={1.6} aria-hidden />
          <span className="ecosystem-label">{d.short}</span>
          <span className="ecosystem-arrow" aria-hidden="true"><ArrowUpRight size={15} /></span>
        </Link>
      );
    })}
  </div>;
}
