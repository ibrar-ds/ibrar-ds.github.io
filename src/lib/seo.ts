import type { Metadata } from "next";
import { profile, site } from "@/content/profile";
export function meta(title: string, description: string, path = ""): Metadata {
  const url = new URL(path, site);
  const images = [
    {
      url: new URL("share.png", site),
      width: 1200,
      height: 630,
      alt: "Ibrar Ahmad, Data Scientist",
    },
  ];
  return {
    metadataBase: new URL(site),
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export const person = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: site,
  sameAs: [profile.github, profile.linkedin],
}).replace(/</g, "\\u003c");
