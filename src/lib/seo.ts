// The share image for pages without their own: used by Open Graph and the
// X (Twitter) card, which a page's own `openGraph`/`twitter` would otherwise
// replace with none.
export const ogImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Atlantis Utility business phone and IT services",
};

/**
 * The share image for a page with its own photo: that photo and its alt text,
 * or the default image when there's none. Returns Open Graph and X card images.
 */
export function shareImages(photo?: { src: string; alt: string }) {
  const image = photo ? { url: photo.src, alt: photo.alt } : ogImage;
  return { openGraph: [image], twitter: [{ url: image.url, alt: image.alt }] };
}
