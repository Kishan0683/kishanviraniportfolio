"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Page-wide effects:
 *  - `.reveal` elements fade/slide in on scroll, staggered among siblings
 *  - `.spot` cards get a spotlight that follows the mouse
 *  - `.tilt` cards tilt in 3D toward the mouse (desktop only)
 */
export function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];

    // --- Scroll reveal with stagger ---
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          observer.unobserve(el);
          const siblings = el.parentElement
            ? Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"))
            : [];
          const delay = reduce ? 0 : Math.max(0, siblings.indexOf(el)) * 110;
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add("visible");
          // After the entrance finishes, drop the slow reveal transition so hover/tilt feel snappy
          timers.push(
            window.setTimeout(() => {
              el.style.transitionDelay = "";
              el.classList.remove("reveal");
            }, delay + 900)
          );
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !finePointer) {
      return () => {
        observer.disconnect();
        timers.forEach(clearTimeout);
      };
    }

    // --- Spotlight + tilt ---
    let tilted: HTMLElement | null = null;
    const onMove = (ev: PointerEvent) => {
      const target = ev.target as HTMLElement | null;
      const spot = target?.closest<HTMLElement>(".spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${ev.clientX - r.left}px`);
        spot.style.setProperty("--my", `${ev.clientY - r.top}px`);
      }
      const tilt = target?.closest<HTMLElement>(".tilt") ?? null;
      if (tilted && tilted !== tilt) resetTilt(tilted);
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width - 0.5;
        const py = (ev.clientY - r.top) / r.height - 0.5;
        const max = Number(tilt.dataset.tilt ?? 6);
        tilt.style.transition = "transform .1s ease-out, border-color .3s, box-shadow .3s";
        tilt.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
        tilted = tilt;
      }
    };
    const resetTilt = (el: HTMLElement) => {
      el.style.transition = "transform .5s ease, border-color .3s, box-shadow .3s";
      el.style.transform = "";
      tilted = null;
    };
    const onLeave = () => tilted && resetTilt(tilted);

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return null;
}

/** Types and deletes each word in a loop. */
export function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let wi = 0;
    let ci = words[0].length;
    let deleting = true;
    let timer: number;
    const step = () => {
      const word = words[wi];
      let delay: number;
      if (deleting) {
        ci--;
        setText(word.slice(0, ci));
        delay = 45;
        if (ci === 0) {
          deleting = false;
          wi = (wi + 1) % words.length;
          delay = 300;
        }
      } else {
        ci++;
        setText(word.slice(0, ci));
        delay = 85;
        if (ci === word.length) {
          deleting = true;
          delay = 2200;
        }
      }
      timer = window.setTimeout(step, delay);
    };
    timer = window.setTimeout(step, 2600);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="gradient">{text}</span>
      <span className="caret" aria-hidden="true" />
    </>
  );
}

/** Shows Good morning / afternoon / evening based on the visitor's local time. */
export function Greeting() {
  const [text, setText] = useState("Hello!");
  useEffect(() => {
    const h = new Date().getHours();
    setText(h < 12 ? "Good morning!" : h < 17 ? "Good afternoon!" : "Good evening!");
  }, []);
  return <>{text}</>;
}

/** Counts up from 0 to `to` when first visible. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Server-render the real number (SEO / no-JS); animate only when motion is allowed.
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1200, 1);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [to]);

  return (
    <span ref={ref} className="num">
      {n}
    </span>
  );
}

export function Year() {
  const [y, setY] = useState<number | null>(null);
  useEffect(() => setY(new Date().getFullYear()), []);
  return <>{y ?? ""}</>;
}
