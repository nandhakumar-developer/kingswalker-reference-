import { capabilities } from "./icons";

export function CapabilityCarousel() {
  const items = capabilities.map(({ title, icon: Icon }) => (
    <li key={title}>
      <Icon size={24} strokeWidth={1.65} aria-hidden />
      <span>{title}</span>
    </li>
  ));

  return (
    <section className="capabilities" aria-label="Business capabilities">
      <div className="capability-window" data-reveal="card">
        <div className="capability-track">
          <ul className="capability-items">{items}</ul>
          <ul className="capability-items" aria-hidden="true">{items}</ul>
        </div>
      </div>
    </section>
  );
}
