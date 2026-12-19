"use client";

import { useLayoutEffect } from "react";

const SELECTOR =
  ":is(header, aside, main) :is(h1, h2, h3, p, a, button, img, span), [data-intro]";
const SECONDS_PER_PIXEL_Y = 0.0009;
const SECONDS_PER_PIXEL_X = 0.0003;

export default function PageIntro() {
  useLayoutEffect(() => {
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
  }, []);

  return null;
}
