"use client";

import { useLayoutEffect } from "react";

const SELECTOR =
  ":is(header, aside, main) :is(h1, h2, h3, p, a, button, img, span, div, footer), [data-intro]";
const SECONDS_PER_PIXEL_Y = 0.0009;
const SECONDS_PER_PIXEL_X = 0.0003;

function play() {
  const items = [...document.querySelectorAll(SELECTOR)].filter(
    (el) => !el.parentElement.closest(SELECTOR),
  );

  items.forEach((el) => {
    const { top, bottom, left } = el.getBoundingClientRect();
    if (bottom <= 0 || top >= window.innerHeight) return;

    const delay = top * SECONDS_PER_PIXEL_Y + left * SECONDS_PER_PIXEL_X;
    el.style.setProperty("--intro-delay", `${delay}s`);
    el.classList.add("intro-run");
  });

  document
    .querySelectorAll("[data-intro-chrome]")
    .forEach((el) => el.classList.add("intro-chrome"));

  document.documentElement.classList.remove("intro-pending");
}

export default function PageIntro() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-pending")) return;

    let cancelled = false;
    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) =>
            window.addEventListener("load", resolve, { once: true }),
          );

    Promise.all([loaded, document.fonts.ready]).then(() => {
      if (!cancelled && root.classList.contains("intro-pending")) play();
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
