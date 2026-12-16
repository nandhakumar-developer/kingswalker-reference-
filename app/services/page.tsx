import { Plus } from "lucide-react";
import { Button, Eyebrow, JsonLd, Partnership, Photo } from "../components/primitives";
import { Reveal, ServiceIndex } from "../components/interactive";
import { divisionIcons } from "../components/icons";
import { cargo, company, divisions } from "../lib/company";
import { pageMetadata, siteUrl } from "../lib/seo";

export const metadata = pageMetadata("Services | Kings Walker", "Explore Kings Walker’s four B2B divisions for water, fresh and frozen food, commercial beverage trade and logistics.", "/services");

const questions = [
  ["Can I enquire about several divisions at once?", "Yes. Select Multiple Services on the business enquiry form and describe the products or services you need together."],
  ["What information should I include in a supply enquiry?", "Include the product, packaging and handling requirements, estimated volumes, delivery destination and target schedule where known."],
  ["How do I discuss a distribution partnership?", "Select Distribution Partnership in the enquiry form and tell us about your company, market and the division you want to work with."],
  ["How are beverage trade enquiries handled?", "Share the product category, origin and destination. Any potential arrangement depends on the applicable requirements and eligibility of the parties involved."],
  ["Where can I ask about pricing and availability?", "Use the business enquiry form with details of your requirements so availability, quantities and commercial terms can be discussed."],
];

export default function Services() {
  return <>
    <section className="wrap inner-hero services-hero">
      <div className="section-head" data-reveal="text"><div><Eyebrow>Our business divisions</Eyebrow><h1>Integrated Solutions.<br /><em>Built for Business.</em></h1></div><p>Explore manufacturing, wholesale supply, commercial trading and logistics through four divisions serving business enquiries.</p></div>
      <Photo source={cargo} className="services-banner" priority wide reveal />
    </section>
    <ServiceIndex />
    {divisions.map((d, i) => {
      const Icon = divisionIcons[i];
      return <section id={d.id} className={`section service-detail detail-${d.id}`} key={d.id}>
        <div className="wrap editorial">
          <Photo source={d} className="service-photo" reveal wide={i === 3} />
          <Reveal><div className="editorial-copy"><Eyebrow>Division 0{i + 1}</Eyebrow><Icon size={33} strokeWidth={1.5} aria-hidden /><h2>{d.title}</h2><p>{d.description}</p>
            <ul className="offerings">{d.offerings.map((o, j) => <li key={o}><span>0{j + 1}</span>{o}</li>)}</ul>
            <Button href={`/contact?service=${d.id}#enquiry`}>{d.cta}</Button>
          </div></Reveal>
        </div>
      </section>;
    })}
    <section className="pearl section"><div className="wrap faq-layout"><div data-reveal="text"><Eyebrow>Before you enquire</Eyebrow><h2>Business FAQs.</h2><p>For specifications and commercial terms, share your requirements with our team.</p><Button href="/contact#enquiry" variant="outline">Make an Enquiry</Button></div>
      <div>{questions.map(([question, answer]) => <details className="faq" data-reveal="card" key={question}><summary>{question}<Plus size={21} aria-hidden /></summary><p>{answer}</p></details>)}</div>
    </div></section>
    <Partnership />
    <JsonLd data={{ "@context": "https://schema.org", "@graph": divisions.map(d => ({ "@type": "Service", name: d.title, description: d.description, provider: { "@type": "Organization", name: company.name }, ...(siteUrl && { url: `${siteUrl}/services#${d.id}` }) })) }} />
  </>;
}
