import type { Metadata } from "next";
import { CustomSoftwarePage } from "@/components/sections/custom-software/CustomSoftwarePage";
import { customSoftware } from "@/components/sections/custom-software/content";
import { shareImages } from "@/lib/seo";

const { path, title, description, photo } = customSoftware;
const images = shareImages(photo);

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: images.openGraph },
  twitter: { title, description, images: images.twitter },
};

export default function Page() {
  return <CustomSoftwarePage />;
}
