import type { Metadata } from "next";
import { CustomSoftwarePage } from "@/components/sections/custom-software/CustomSoftwarePage";
import { customSoftware } from "@/components/sections/custom-software/content";
import { ogImage } from "@/lib/seo";

const { path, title, description } = customSoftware;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

export default function Page() {
  return <CustomSoftwarePage />;
}
