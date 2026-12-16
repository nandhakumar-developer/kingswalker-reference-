import { Ecosystem } from "../components/ecosystem";
import { Reveal, Values } from "../components/interactive";
import { Button, Eyebrow, Partnership, Photo } from "../components/primitives";
import { cargo, company, warehouse } from "../lib/company";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata("About Us | Kings Walker", "Learn about Kings Walker’s B2B manufacturing, supply, trade and logistics divisions and its approach to commercial partnerships.", "/about");

export default function About() {
  return <>
    <section className="wrap inner-hero about-hero">
      <div data-reveal="text"><Eyebrow>About Kings Walker</Eyebrow><h1>A Business Built for <em>Greater Possibilities.</em></h1><p>{company.statement}</p></div>
      <Photo source={warehouse} className="about-photo" reveal priority />
    </section>
    <section className="pearl section"><div className="wrap"><div className="section-head" data-reveal="text"><div><Eyebrow>Company overview</Eyebrow><h2>Four divisions.<br />One company.</h2></div><p>Kings Walker is a diversified B2B company working across manufacturing, supply, international trade and logistics. We work with commercial buyers and partners to understand their requirements and explore where our divisions can help.</p></div>
      <div className="vision-grid"><article data-reveal="card"><h3>Our Vision</h3><p>{company.vision}</p></article><article data-reveal="card"><h3>Our Mission</h3><p>{company.mission}</p></article></div>
    </div></section>
    <section className="wrap section"><Reveal><Eyebrow>Core values</Eyebrow><h2>How we work.</h2></Reveal><Values /></section>
    <section className="pearl section"><div className="wrap ecosystem-section"><div data-reveal="text"><Eyebrow>Business structure</Eyebrow><h2>Four ways to work with us.</h2></div><Ecosystem /></div></section>
    <section className="wrap section editorial"><Photo source={cargo} className="service-photo" reveal /><div className="editorial-copy" data-reveal="text"><Eyebrow>Brand philosophy</Eyebrow><h2>Moving Forward <em>with Purpose.</em></h2><p>We build professional relationships by understanding the commercial requirements first. That means discussing product specifications, supply needs, trade requirements and how goods move before agreeing on the scope of work.</p><Button href="/services" variant="outline">Explore Our Divisions</Button></div></section>
    <Partnership about />
  </>;
}
