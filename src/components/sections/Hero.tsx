import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { formatPrice, fromPrice, packages } from "@/content/pricing";

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const h = dict.hero;
  const basic = packages[locale].basic;
  return (
    <section aria-labelledby="hero-title" className="ls-hero">
      <div className="ls-wrap">
        <h1 id="hero-title">
          {h.title.split(" ").map((word, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              {word}&nbsp;
            </span>
          ))}
        </h1>
        <div className="ls-hero-row">
          <div style={{ paddingBottom: 56 }}>
            <p className="ls-sub text-pretty">{h.sub}</p>
            <div className="ls-ctas">
              <a href="#kontakt" className="ls-btn ls-btn-dark">
                {h.cta}
                <ArrowRightIcon size={18} weight="bold" aria-hidden="true" />
              </a>
              <a href="#hinnad" className="ls-btn ls-btn-light">
                {h.secondary}
              </a>
            </div>
          </div>
          <div className="ls-quote">
            <h2>{basic.name}</h2>
            <p className="ls-price-big">
              <small>{h.from}</small>
              <b>{formatPrice(fromPrice)}</b>
            </p>
            <ul className="ls-ticks">
              {h.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
