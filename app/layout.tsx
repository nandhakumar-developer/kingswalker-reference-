import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource/cinzel/latin-700.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { ScrollReveals } from "./components/scroll-reveals";
import { SiteIntro } from "./components/site-intro";
import { JsonLd } from "./components/primitives";
import { company } from "./lib/company";
import { siteUrl } from "./lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  icons: { icon: "/media/emblem.webp" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a className="skip" href="#main">Skip to content</a>
    <Header /><main id="main">{children}</main><Footer />
    <SiteIntro logo={company.logo} />
    <ScrollReveals />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: company.name, ...(siteUrl && { url: siteUrl, logo: siteUrl + company.logo }) }} />
  </body></html>;
}
