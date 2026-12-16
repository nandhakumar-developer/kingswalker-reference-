import { ArrowDown } from "lucide-react";
import { principleIcons } from "./components/icons";
import { CapabilityCarousel } from "./components/capability-carousel";
import { Button, Eyebrow, Partnership, Photo } from "./components/primitives";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Ecosystem } from "./components/ecosystem";
import { HeroVideo } from "./components/hero-video";
import { TradeMap } from "./components/trade-map";
import { Reveal, ServiceShowcase } from "./components/interactive";
import { cargo, company, warehouse } from "./lib/company";
import { pageMetadata } from "./lib/seo";

export const metadata = pageMetadata("Kings Walker | B2B Manufacturing, Supply, Trade & Logistics", "Explore Kings Walker's B2B solutions across water manufacturing and supply, fresh and frozen food, liquor import and export, and logistics services.", "/");

const principles = [
  ["Quality-focused approach", "Specific product and handling requirements guide each conversation."],
  ["Diversified capabilities", "Four divisions cover essential products, commercial trade and logistics."],
  ["Commercial reliability", "Clear scopes and agreed terms underpin our business relationships."],
  ["Professional partnerships", "We work with business customers, distributors and trading partners."],
  ["Supply chain coordination", "We consider what happens between sourcing and delivery."],
  ["Customer-oriented service", "Each enquiry starts with what your business needs."],
];

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <Eyebrow>Manufacturing · Supply · Global Trade</Eyebrow>
          <h1>
            <span>Building Business.</span>
            <em>Connecting the <span className="text-gold">World.</span></em>
          </h1>
          <p>{company.description}</p>
          <div className="actions"><AnimatedButton href="/services" variant="outline">Our Services</AnimatedButton><AnimatedButton href="/contact#enquiry" variant="gold">Partner With Us</AnimatedButton></div>
        </div>
      </div>
      <HeroVideo {...company.heroVideo} />
    </section>
    <CapabilityCarousel />
    <section className="wrap section" id="divisions">
      <ServiceShowcase heading={
        <Reveal><div className="section-head"><div><Eyebrow>Our business divisions</Eyebrow><h2>Four Divisions.<br /><em>One Business Vision.</em></h2></div></div></Reveal>
      } />
    </section>
    <section className="pearl section about-home"><div className="wrap editorial">
      <div className="layered" data-reveal="media"><Photo source={warehouse} className="layer-main" /><Photo source={cargo} className="layer-detail" /></div>
      <Reveal><div className="editorial-copy"><Eyebrow>About Kings Walker</Eyebrow><h2>Built on Trust.<br /><em>Driven by Excellence.</em></h2><p>Kings Walker is a diversified B2B business focused on manufacturing, supply, international trade and logistics. Our approach is centred on understanding business requirements and building dependable commercial relationships.</p><Button href="/about" variant="outline">Discover Kings Walker</Button></div></Reveal>
    </div></section>
    <section className="wrap section ecosystem-section ecosystem-home">
      <Reveal><div><Eyebrow>How we work together</Eyebrow><h2>A connected business.</h2><p>Essential products, trade and logistics come together under one business.</p></div></Reveal><Ecosystem outward />
    </section>
    <section className="world section"><div className="wrap world-inner">
      <div data-reveal="text"><Eyebrow>International business</Eyebrow><h2>Business Without <em>Borders.</em></h2><p>Connecting manufacturing, supply, trade and logistics through a business-first approach.</p><Button href="/services#liquor">Explore Trade</Button></div>
      <TradeMap />
    </div></section>
    <section className="section approach">
      <div className="wrap">
        <Reveal><div className="section-head"><div><Eyebrow>Our approach</Eyebrow><h2>Why Kings Walker.</h2></div><a className="jump-link" href="#partnership">Work with us <ArrowDown size={17} aria-hidden /></a></div></Reveal>
        <div className="bento">
          {principles.map(([title, body], index) => {
            const Icon = principleIcons[index];
            return <article key={title} data-reveal="card" data-reveal-repeat={index > 0 ? "" : undefined}>
              <Icon size={29} strokeWidth={1.5} aria-hidden />
              <div><h3>{title}</h3><p>{body}</p></div>
            </article>;
          })}
        </div>
      </div>
    </section>
    <div id="partnership"><Partnership /></div>
  </>;
}
