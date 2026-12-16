import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company, divisions, navigation } from "../lib/company";
import { CopyrightYear } from "./year";
import { Brand } from "./primitives";

export function Footer() {
  const { email, phone, address } = company.contact;
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid" data-reveal="card">
      <div><Brand /><p>Manufacturing, essential supply, international trade and logistics for business customers.</p></div>
      <div><h2>Explore</h2>{navigation.map(n => <Link key={n.href} href={n.href}>{n.label}</Link>)}</div>
      <div><h2>Business divisions</h2>{divisions.map(d => <Link key={d.id} href={`/services#${d.id}`}>{d.title}</Link>)}</div>
      <div><h2>Work with us</h2><Link href="/contact#enquiry">Business enquiry <ArrowUpRight size={15} aria-hidden /></Link>
        {email && <a href={`mailto:${email}`}>{email}</a>}{phone && <a href={`tel:${phone}`}>{phone}</a>}{address && <p>{address}</p>}
        {company.social.map(s => <a href={s.url} key={s.url}>{s.label}</a>)}
      </div>
    </div>
    <div className="footer-bottom" data-reveal="card"><span>© <CopyrightYear /> Kings Walker</span><Link href="/contact#privacy">Enquiry privacy</Link></div>
  </div></footer>;
}
