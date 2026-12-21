import type { Metadata } from "next";
import { SecuritySystemsPage } from "@/components/sections/security-systems/SecuritySystemsPage";
import { securitySystems } from "@/components/sections/security-systems/content";
import { shareImages } from "@/lib/seo";

const { path, title, description, photo } = securitySystems;
const images = shareImages(photo);

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: images.openGraph },
  twitter: { title, description, images: images.twitter },
};

export default function Page() {
  return <SecuritySystemsPage />;
}
