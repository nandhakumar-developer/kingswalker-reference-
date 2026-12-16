import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import { ContactForm } from "../components/contact-form";
import { Eyebrow } from "../components/primitives";
import { company, divisions } from "../lib/company";
import { serviceOptions } from "../lib/enquiry";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata("Contact Us | Kings Walker", "Send Kings Walker a B2B enquiry about manufacturing, commercial supply, distribution, trade or logistics.", "/contact");

async function FormWithSelection({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const selected = typeof service === "string" && serviceOptions.some(option => option.id === service) ? service : "";
  return <ContactForm key={selected} initialService={selected} />;
}

export default function Contact({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { email, phone, address } = company.contact;
  return <>
    <section className="contact-heading"><div className="wrap" data-reveal="text"><Eyebrow>Contact Kings Walker</Eyebrow><h1>Let’s Talk <em>Business.</em></h1><p>Share your requirements with Kings Walker and start a conversation about your next business opportunity.</p></div></section>
    <section className="wrap contact-layout section">
      <aside data-reveal="text"><BriefcaseBusiness size={35} strokeWidth={1.5} aria-hidden /><h2>Start with your requirements.</h2><p>Include your product or service, estimated quantities and destination where relevant.</p>
        {(email || phone || address) && <address>{email && <p><a href={`mailto:${email}`}>{email}</a></p>}{phone && <p><a href={`tel:${phone}`}>{phone}</a></p>}{address && <p>{address}</p>}</address>}
        <div className="contact-divisions"><h3>Choose a division</h3>{divisions.map(d => <Link key={d.id} href={`/contact?service=${d.id}#enquiry`}>{d.title}<ArrowUpRight size={17} aria-hidden /></Link>)}</div>
      </aside>
      <Suspense fallback={<div className="enquiry-form" aria-busy="true"><h2>Business enquiry</h2><p>Loading the enquiry form…</p></div>}><FormWithSelection searchParams={searchParams} /></Suspense>
    </section>
    <section className="pearl privacy section" id="privacy"><div className="wrap" data-reveal="text"><Eyebrow>Enquiry privacy</Eyebrow><h2>How we use your enquiry.</h2><p>The form records the contact details, company information and requirements you provide so Kings Walker can review and respond. Please leave out payment details, identity documents and other sensitive information.</p><p>To ask about a submission or request a correction or deletion, choose General Business Enquiry and include your reference if available.</p></div></section>
  </>;
}
