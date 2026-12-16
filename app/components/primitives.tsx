import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company } from "../lib/company";

export function Brand() {
  return <Link href="/" className="brand">
    <Image src={company.logo} width={54} height={54} alt="" unoptimized />
    <span><strong>KINGS WALKER</strong><small>MANUFACTURING &amp; TRADE</small></span>
  </Link>;
}

export function Button({ href, children, variant = "" }: { href: string; children: React.ReactNode; variant?: string }) {
  return <Link href={href} className={`button ${variant}`}>{children}<ArrowUpRight size={17} aria-hidden /></Link>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function Photo({ source, className = "", priority = false, wide = false, reveal = false }: {
  source: { image: string; alt: string }; className?: string; priority?: boolean; wide?: boolean; reveal?: boolean;
}) {
  return <div className={`photo ${className}`} data-reveal={reveal ? "media" : undefined}><Image src={source.image} alt={source.alt} fill preload={priority} sizes={wide ? "(max-width: 720px) 100vw, 90vw" : "(max-width: 900px) 100vw, 55vw"} /></div>;
}

export function Partnership({ about = false }: { about?: boolean }) {
  return <section className="partnership"><div className="wrap partnership-inner">
    <div data-reveal="text"><Eyebrow>Business enquiries</Eyebrow><h2>{about ? "Let’s Build a Lasting Business Relationship." : "Your Next Business Partnership Starts Here."}</h2>
    <p>Tell us what your business needs. Explore how Kings Walker can support your next opportunity.</p></div>
    <div className="actions" data-reveal="card"><Button href="/contact#enquiry">Discuss Your Requirements</Button><Button href="/contact" variant="outline">Contact Our Team</Button></div>
  </div></section>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
