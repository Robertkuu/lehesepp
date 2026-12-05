"use client";

import { useEffect, useRef } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import type { Dictionary } from "@/i18n";

// Kept as id="naidised": links already sent in e-mails point to lehesepp.ee/#naidised.
export function Samples({ dict }: { dict: Dictionary }) {
  const s = dict.samples;
  const row = useRef<HTMLUListElement>(null);
  const paused = useRef(false);

  const step = (dir: number) => {
    const el = row.current;
    if (!el?.firstElementChild) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = (el.firstElementChild as HTMLElement).offsetWidth + 16;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft < 4;
    const left = dir > 0 && atEnd ? 0 : dir < 0 && atStart ? el.scrollWidth : el.scrollLeft + dir * w;
    el.scrollTo({ left, behavior: still ? "auto" : "smooth" });
  };

  // Auto-advance right to left; pauses while the visitor hovers, focuses or touches the row.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current && !document.hidden) step(1);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const pause = () => (paused.current = true);
  const resume = () => (paused.current = false);

  return (
    <section id="naidised" aria-labelledby="naidised-title" className="ls-ghost" data-word={dict.ghost.samples}>
      <div className="ls-wrap">
        <div className="ls-dot" />
        <h2 id="naidised-title" className="ls-title">
          {s.title}
        </h2>
        <div className="ls-work-nav">
          <button type="button" aria-label={s.prev} onClick={() => step(-1)}>
            <ArrowLeftIcon size={20} weight="bold" aria-hidden="true" />
          </button>
          <button type="button" aria-label={s.next} onClick={() => step(1)}>
            <ArrowRightIcon size={20} weight="bold" aria-hidden="true" />
          </button>
        </div>
        <ul
          ref={row}
          className="ls-work"
          tabIndex={0}
          aria-label={s.title}
          onPointerEnter={pause}
          onPointerLeave={resume}
          onFocus={pause}
          onBlur={resume}
          onTouchStart={pause}
        >
          {s.work.map((w) => (
            <li key={w.url}>
              <a href={w.url} target="_blank" rel="noopener">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, small fixed screenshots */}
                <img src={w.img} alt={w.name} width={1280} height={800} loading="lazy" />
                <h3>{w.name}</h3>
                <span className="ls-url">{w.url.replace("https://", "")}</span>
                <p>{w.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
