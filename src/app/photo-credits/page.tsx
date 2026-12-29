import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { placeName } from "@/content/locations";
import { placePhotos } from "@/content/place-photos";
import { ogImage } from "@/lib/seo";

const path = "/photo-credits";
const title = "Photo Credits | Atlantis Utility";
const description = "Credits and licenses for the town and neighborhood photos used on our service-area pages.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  robots: { index: false, follow: true },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

export default function PhotoCreditsPage() {
  const places = Object.keys(placePhotos)
    .map((slug) => ({ slug, photos: placePhotos[slug].filter((p) => p.credit) }))
    .filter((p) => p.photos.length > 0)
    .sort((a, b) => placeName(a.slug).localeCompare(placeName(b.slug)));
  const link = "underline decoration-dotted underline-offset-2 hover:text-brand-strong";
  return (
    <LegalPage
      path={path}
      title={title}
      description={description}
      intro={
        <p>
          The town and neighborhood photos on our service-area pages come from Wikimedia Commons. We thank the
          photographers below. Each photo is used under the license shown, and was resized and cropped to fit the page.
        </p>
      }
      sections={[
        {
          id: "credits",
          title: "Service-area photos",
          body: (
            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {places.flatMap(({ slug, photos }) =>
                photos.map((p) => (
                  <li key={p.src} className="text-small">
                    <span className="font-semibold">{placeName(slug)}</span>:{" "}
                    <a href={p.credit!.source} target="_blank" rel="noopener noreferrer" className={link}>
                      {p.credit!.author}
                    </a>
                    ,{" "}
                    {p.credit!.licenseUrl ? (
                      <a href={p.credit!.licenseUrl} target="_blank" rel="noopener noreferrer license" className={link}>
                        {p.credit!.license}
                      </a>
                    ) : (
                      p.credit!.license
                    )}
                  </li>
                )),
              )}
            </ul>
          ),
        },
      ]}
    />
  );
}
