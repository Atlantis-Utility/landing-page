"use client";

import { Pause, Play, Star } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import type { Review } from "@/content/reviews";

const INTERVAL = 7000;

// One review at a time, crossfading every few seconds. Every review stays in
// the HTML; the hidden ones are only faded out. Rotation stops under reduced
// motion, while hovered or focused, and with the pause button.
export function ReviewRotator({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const running = !paused && !held && !reduced && reviews.length > 1;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % reviews.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, index, reviews.length]);

  return (
    <div
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false);
      }}
    >
      {/* Stacked in one grid cell, so the block keeps the tallest review's height. */}
      <div className="grid">
        {reviews.map((r, i) => {
          const active = i === index;
          return (
            <figure
              key={r.quote}
              aria-hidden={!active}
              className={`[grid-area:1/1] transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                active ? "opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="flex gap-1 text-orange" role="img" aria-label={`Rated ${r.rating} out of 5`}>
                {Array.from({ length: r.rating }, (_, s) => (
                  <Star key={s} size={18} weight="fill" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 text-body font-medium">
                <p>“{r.quote}”</p>
              </blockquote>
            </figure>
          );
        })}
      </div>

      {reviews.length > 1 && (
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play reviews" : "Pause reviews"}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-line-strong/50 transition-colors hover:bg-ink/10"
          >
            {paused ? <Play size={14} weight="fill" aria-hidden="true" /> : <Pause size={14} weight="fill" aria-hidden="true" />}
          </button>
          <ul className="flex items-center">
            {reviews.map((r, i) => (
              <li key={r.quote}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show review ${i + 1} of ${reviews.length}`}
                  aria-current={i === index ? "true" : undefined}
                  className="group flex size-6 cursor-pointer items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 rounded-full bg-ink transition-[width,opacity] duration-300 motion-reduce:transition-none ${
                      i === index ? "w-6 opacity-100" : "w-2 opacity-35 group-hover:opacity-60"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
