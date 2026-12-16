import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { divisions } from "../lib/company";
import { divisionIcons } from "./icons";

const outwardRoutes = [
  "M360 150L245 58H120",
  "M360 150L475 58H600",
  "M360 150L245 242H120",
  "M360 150L475 242H600",
];

export function Ecosystem({ outward = false }: { outward?: boolean }) {
  return <div className="ecosystem" data-reveal="media">
    <svg viewBox="0 0 720 300" preserveAspectRatio="none" aria-hidden="true">
      <path d="M120 58H245L360 150 475 58H600M120 242H245L360 150 475 242H600" />
      {outward && outwardRoutes.map((route) => (
        <polygon key={route} className="ecosystem-moving-arrow" points="-12,-6 0,0 -12,6" opacity="0">
          <animateMotion path={route} dur="3s" repeatCount="indefinite" rotate="auto"
            calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.6;1" />
          <animate attributeName="opacity" dur="3s" repeatCount="indefinite"
            calcMode="discrete" values="1;0" keyTimes="0;0.6" />
        </polygon>
      ))}
    </svg>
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
