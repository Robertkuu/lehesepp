import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { Dictionary } from "@/i18n";

const looks = ["", "ls-card-ink", "ls-card-mint"];

export function Process({ dict }: { dict: Dictionary }) {
  const p = dict.process;
  return (
    <section id="protsess" aria-labelledby="protsess-title" className="ls-ghost" data-word={dict.ghost.process}>
      <div className="ls-wrap">
        <div className="ls-dot" />
        <h2 id="protsess-title" className="ls-title">
          {p.title}
        </h2>
        <p className="ls-lead">{p.time}</p>
        <ol className="ls-steps">
          {p.steps.map((s, i) => (
            <li key={s.title} className={`ls-card ${looks[i % looks.length]}`}>
              <div className="ls-step-n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <a href="#kontakt" className="ls-cta-bar">
          {p.cta}
          <span className="ls-arrow">
            <ArrowRightIcon size={26} weight="bold" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
