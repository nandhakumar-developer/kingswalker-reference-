import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/latin-600-italic.css";
import "./globals.css";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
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
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: company.name, ...(siteUrl && { url: siteUrl, logo: siteUrl + company.logo }) }} />
  </body></html>;
}
