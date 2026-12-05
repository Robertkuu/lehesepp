import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { formatPrice, packages, prices, type PackageKey } from "@/content/pricing";

const order: PackageKey[] = ["basic", "pro"];

export function Pricing({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const p = dict.pricing;
  return (
    <section id="hinnad" aria-labelledby="hinnad-title" className="ls-ghost" data-word={dict.ghost.pricing}>
      <div className="ls-wrap">
        <div className="ls-dot" />
        <h2 id="hinnad-title" className="ls-title">
          {p.title}
        </h2>
        <p className="ls-lead">{p.sub}</p>
        <ul className="ls-prices">
          {order.map((key) => {
            const pkg = packages[locale][key];
            const price = prices[key];
            const featured = Boolean(pkg.badge);
            return (
              <li key={key} className={`ls-price ${featured ? "ls-price-hl" : ""}`}>
                <div className="ls-price-top">
                  <h3>{pkg.name}</h3>
                  {pkg.badge && <span className="ls-badge">{pkg.badge}</span>}
                </div>
                <p className="ls-desc">{pkg.description}</p>
                {price === null ? (
                  <p className="ls-amount ls-amount-text">{pkg.priceLabel}</p>
                ) : (
                  <p className="ls-amount">
                    <small>{pkg.priceLabel}</small>
                    {formatPrice(price)}
                  </p>
                )}
                <ul className="ls-ticks">
                  {pkg.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a href="#kontakt" className={`ls-btn ${featured ? "ls-btn-mint" : "ls-btn-dark"}`}>
                  {pkg.cta}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="ls-note">
          {p.free} {p.payLater}
        </p>
      </div>
    </section>
  );
}
