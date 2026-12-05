import type { Dictionary } from "@/i18n";

type FaqItem = { q: string; a: string };

export function Faq({ dict, items }: { dict: Dictionary; items?: readonly FaqItem[] }) {
  const f = dict.faq;
  return (
    <section id="kkk" aria-labelledby="kkk-title" className="ls-ghost" data-word={dict.ghost.faq}>
      <div className="ls-wrap">
        <div className="ls-dot" />
        <h2 id="kkk-title" className="ls-title">
          {f.title}
        </h2>
        <div className="ls-faq">
          {(items ?? f.items).map((item) => (
            <details key={item.q} name="kkk">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
