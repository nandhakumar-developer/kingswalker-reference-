import { capabilities } from "./icons";
import { InfiniteRibbon } from "@/components/ui/infinite-ribbon";

export function CapabilityCarousel() {
  const items = capabilities.map(({ title, icon: Icon }) => (
    <span className="capability-label" key={title}>
      <Icon size={20} strokeWidth={1.65} aria-hidden />
      <span>{title}</span>
    </span>
  ));

  return (
    <section className="capabilities" aria-label="Business capabilities">
      <InfiniteRibbon className="capability-ribbon capability-ribbon-primary" duration={32} rotation={3} repeat={2}>
        {items}
      </InfiniteRibbon>
      <InfiniteRibbon className="capability-ribbon capability-ribbon-gold" duration={32} rotation={-3} reverse repeat={2}>
        {items}
      </InfiniteRibbon>
    </section>
  );
}
