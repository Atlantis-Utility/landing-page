import type { Metadata } from "next";
import { SecuritySystemsPage } from "@/components/sections/security-systems/SecuritySystemsPage";
import { securitySystems } from "@/components/sections/security-systems/content";
import { ogImage } from "@/lib/seo";

const { path, title, description } = securitySystems;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

export default function Page() {
  return <SecuritySystemsPage />;
}
