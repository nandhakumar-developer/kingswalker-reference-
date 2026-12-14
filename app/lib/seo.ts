import type { Metadata } from "next";
import { company } from "./company";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    alternates: siteUrl ? { canonical: siteUrl + path } : undefined,
    openGraph: { title, description, siteName: company.name, type: "website", url: siteUrl ? siteUrl + path : undefined, images: siteUrl ? [siteUrl + "/media/social.webp"] : undefined },
    twitter: { card: "summary_large_image", title, description, images: siteUrl ? [siteUrl + "/media/social.webp"] : undefined },
  };
}
