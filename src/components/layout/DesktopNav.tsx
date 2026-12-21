"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { lift } from "@/components/ui/ButtonLink";
import { isNavGroup, navLabel, type NavLink } from "@/lib/pages";
import { mainNav, menuPreviews, menuQuickHeading, menuQuickLinks } from "@/lib/site";

// Mega menu: a photo card linking to the group's overview page, the group's
// pages, then a column of the pages people look for from anywhere (pricing,
// features, contact). Hovering or focusing a link turns the card into that
// page's preview: its photo, title, description and a link to it. Each panel is a disclosure: a click toggles
// a group, hovering with a mouse opens it, and Escape, an outside click or
// moving focus away closes it.
// Each panel spans the header (the nearest positioned ancestor), so the list
// items stay unpositioned. Closed panels stay in the DOM (hidden with
// `invisible`), so every link is in the HTML.
export function DesktopNav() {
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set());
  // The link being previewed in the card.
  const [preview, setPreview] = useState<NavLink | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number>(undefined);
  const baseId = useId();
  const pathname = usePathname();

  // Close after navigating. These adjust state while rendering, so React redoes
  // the render straight away instead of painting the old state first.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(null);
  }

  // Each time a panel opens or closes, drop the photo preview and remember the panel.
  const [lastOpen, setLastOpen] = useState(open);
  if (open !== lastOpen) {
    setLastOpen(open);
    setPreview(null);
    if (open !== null && !seen.has(open)) setSeen(new Set(seen).add(open));
  }

  // The header shows its glass bar while a panel is open, even over the hero.
  useEffect(() => {
    const header = navRef.current?.closest<HTMLElement>("[data-header]");
    if (header) header.dataset.menuOpen = String(open !== null);
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      navRef.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const hoverOpen = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setOpen(i);
  };
  // Long enough for the pointer to cross from the button down to the panel.
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = window.setTimeout(() => setOpen(null), 200);
  };

  const linkClass =
    "block rounded-md px-3 py-1.5 text-body-sm font-medium transition-colors hover:bg-sand hover:text-brand-strong focus-visible:bg-sand focus-visible:text-brand-strong aria-[current=page]:text-brand-strong";

  const headingClass = "mb-2 px-3 font-display text-label font-bold tracking-normal text-brand-strong";

  const renderLink = (link: NavLink) => (
    <li key={link.path}>
      <Link
        href={link.path}
        aria-current={pathname === link.path ? "page" : undefined}
        onPointerEnter={() => setPreview(link)}
        onFocus={() => setPreview(link)}
        className={linkClass}
      >
        {navLabel(link)}
      </Link>
    </li>
  );

  return (
    <nav ref={navRef} aria-label="Main" className="ml-auto hidden xl:block">
      <ul className="flex items-center gap-1 font-body text-label font-medium tracking-normal text-on-dark">
        {mainNav.map((group, i) => {
          if (!isNavGroup(group))
            return (
              <li key={group.label} data-intro>
                <Link
                  href={group.path}
                  aria-current={pathname === group.path ? "page" : undefined}
                  className={`flex items-center rounded-full px-2.5 py-2 whitespace-nowrap hover:text-amber focus-visible:text-amber aria-[current=page]:text-amber ${lift}`}
                >
                  {group.label}
                </Link>
              </li>
            );
          const isOpen = open === i;
          const panelId = `${baseId}-${i}`;
          // The group's overview page is always the first link in the list, and
          // the card opens on its preview, even when the page is also a quick link.
          const [overview] = group.links;
          const quickLinks = group.quickLinks === false ? [] : menuQuickLinks;
          const links = group.links.filter(
            (l) => l === overview || !quickLinks.some((q) => q.path === l.path),
          );
          const count = group.columns ?? 1;
          const perColumn = Math.ceil(links.length / count);
          const linkColumns = Array.from({ length: count }, (_, c) =>
            links.slice(c * perColumn, (c + 1) * perColumn),
          );
          // Every photo the card can show, stacked so a hover crossfades.
          const imageOf = (l: NavLink) => l.image ?? menuPreviews[l.path]?.image ?? group.image.src;
          const photos = [...new Set([group.image.src, ...group.links.map(imageOf), ...quickLinks.map(imageOf)])];
          const active = isOpen ? preview : null;
          const card = active
            ? {
                href: active.path,
                title: navLabel(active),
                body: menuPreviews[active.path]?.description ?? group.description,
                cta: `View ${navLabel(active)}`,
                image: imageOf(active),
              }
            : {
                href: overview.path,
                title: navLabel(overview),
                body: menuPreviews[overview.path]?.description ?? group.description,
                cta: `View ${navLabel(overview)}`,
                image: imageOf(overview),
              };
          const shown = card.image;
          return (
            <li
              key={group.label}
              data-intro
              onPointerEnter={hoverOpen(i)}
              onPointerLeave={hoverClose}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
              }}
            >
              <button
                type="button"
                data-menu={i}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-2 whitespace-nowrap hover:text-amber focus-visible:text-amber aria-expanded:text-amber ${lift}`}
              >
                {group.label}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className={`transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                >
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div
                id={panelId}
                data-lenis-prevent
                className={`absolute inset-x-0 top-full max-h-[calc(100svh-6rem)] overflow-y-auto border-y border-line bg-canvas text-ink transition-[opacity,translate,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                }`}
              >
                {/* The photo card is a third of the width in every menu; without the
                    Get Started column, the links take the other two thirds. */}
                <div
                  className={`container-page grid gap-10 py-10 ${count === 2 && quickLinks.length ? "grid-cols-4" : "grid-cols-3"}`}
                >
                  <Link
                    href={card.href}
                    aria-current={pathname === card.href ? "page" : undefined}
                    className="group/card relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-lg p-6 text-on-dark"
                  >
                    {/* Loaded on first open, so closed menus cost no downloads. */}
                    {seen.has(i) &&
                      photos.map((src) => (
                        <Image
                          key={src}
                          src={src}
                          alt=""
                          fill
                          unoptimized
                          sizes="33vw"
                          className={`-z-10 object-cover transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-105 motion-reduce:transition-none ${
                            src === shown ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      ))}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/10"
                    />
                    {/* Re-keyed per preview so the text eases in each time it changes. */}
                    <span key={card.href} className="flex flex-col motion-safe:animate-[sms-in_0.4s_cubic-bezier(0.22,1,0.36,1)_both]">
                      <span className="font-display text-title-lg font-bold">{card.title}</span>{" "}
                      <span className="mt-2 text-body-sm text-on-dark/85">{card.body}</span>
                    </span>{" "}
                    <span className="mt-4 inline-flex items-center gap-2 font-display text-label font-bold text-amber">
                      {card.cta}
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover/card:translate-x-1 motion-reduce:transition-none"
                      >
                        <path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </Link>

                  <div className={`border-l border-line pl-6 ${count === 2 || !quickLinks.length ? "col-span-2" : ""}`}>
                    <p id={`${panelId}-main`} className={headingClass}>
                      {group.heading ?? group.label}
                    </p>
                    <div className={count === 2 ? "grid grid-cols-2 gap-x-6" : ""}>
                      {linkColumns.map((col, c) => (
                        <ul key={c} aria-labelledby={`${panelId}-main`}>
                          {col.map(renderLink)}
                        </ul>
                      ))}
                    </div>
                  </div>

                  {quickLinks.length > 0 && (
                    <div className="border-l border-line pl-6">
                      <p id={`${panelId}-quick`} className={headingClass}>
                        {menuQuickHeading}
                      </p>
                      <ul aria-labelledby={`${panelId}-quick`}>
                        {/* The menu's own overview is already first in its list. */}
                        {quickLinks.filter((q) => q.path !== overview.path).map(renderLink)}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
