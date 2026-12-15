import { ArrowDown, Globe2 } from "lucide-react";
import { capabilities, principleIcons } from "./components/icons";
import { Button, Eyebrow, Partnership, Photo } from "./components/primitives";
import { Ecosystem } from "./components/ecosystem";
import { HeroVideo } from "./components/hero-video";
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
      <div className="hero-inner wrap"><div className="hero-copy">
        <Eyebrow>Manufacturing · Supply · Global Trade</Eyebrow>
        <h1><span>Building Business.</span><em>Connecting the World.</em></h1>
        <p>{company.description}</p>
        <div className="actions"><Button href="/services">Explore Our Services</Button><Button href="/contact#enquiry" variant="outline">Become a Business Partner</Button></div>
      </div></div>
      <HeroVideo {...company.heroVideo} />
    </section>
    <section className="capabilities" aria-label="Business capabilities"><div className="wrap capability-grid">
      {capabilities.map(({ title, icon: Icon }) => <div key={title}><Icon size={27} strokeWidth={1.55} aria-hidden />{title}</div>)}
    </div></section>
    <section className="wrap section" id="divisions">
      <Reveal><div className="section-head"><div><Eyebrow>Our business divisions</Eyebrow><h2>Four Divisions.<br /><em>One Business Vision.</em></h2></div><p>Explore the products and services behind Kings Walker’s work with commercial buyers and partners.</p></div></Reveal>
      <ServiceShowcase />
    </section>
    <section className="pearl section"><div className="wrap editorial">
      <div className="layered"><Photo source={warehouse} className="layer-main" /><Photo source={cargo} className="layer-detail" /></div>
      <Reveal><div className="editorial-copy"><Eyebrow>About Kings Walker</Eyebrow><h2>Built on Trust.<br /><em>Driven by Excellence.</em></h2><p>Kings Walker is a diversified B2B business focused on manufacturing, supply, international trade and logistics. Our approach is centred on understanding business requirements and building dependable commercial relationships.</p><Button href="/about" variant="outline">Discover Kings Walker</Button></div></Reveal>
    </div></section>
    <section className="wrap section ecosystem-section">
      <Reveal><div><Eyebrow>How we work together</Eyebrow><h2>A connected business.</h2><p>Essential products, trade and logistics come together under one business.</p></div></Reveal><Ecosystem />
    </section>
    <section className="world section"><div className="wrap world-inner">
      <div><Eyebrow>International business</Eyebrow><h2>Business Without <em>Borders.</em></h2><p>Connecting manufacturing, supply, trade and logistics through a business-first approach.</p><Button href="/services#liquor" variant="light-text">Explore International Trade</Button></div>
      <div className="map" role="img" aria-label="Conceptual world map"><Globe2 size={32} strokeWidth={1.2} aria-hidden /></div>
    </div></section>
    <section className="wrap section">
      <Reveal><div className="section-head"><div><Eyebrow>Our approach</Eyebrow><h2>Why Kings Walker.</h2></div><a className="jump-link" href="#partnership">Work with us <ArrowDown size={17} aria-hidden /></a></div></Reveal>
      <div className="bento">{principles.map(([title, body], index) => { const Icon = principleIcons[index]; return <article key={title}><Icon size={29} strokeWidth={1.5} aria-hidden /><div><h3>{title}</h3><p>{body}</p></div></article>; })}</div>
    </section>
    <div id="partnership"><Partnership /></div>
  </>;
}
