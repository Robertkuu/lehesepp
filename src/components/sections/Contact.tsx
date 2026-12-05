import type { Dictionary } from "@/i18n";
import { routes, type Locale } from "@/i18n/config";
import { site, emailUrl, phoneUrl, whatsappUrl } from "@/lib/site";
import { QuoteForm } from "@/components/contact/QuoteForm";

export function Contact({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const c = dict.contact;
  const direct = [
    { href: phoneUrl, label: c.phone, value: site.phoneDisplay },
    { href: emailUrl, label: c.email, value: site.email },
    { href: `mailto:${site.email2}`, label: c.email, value: site.email2 },
    { href: whatsappUrl, label: c.whatsapp, value: site.phoneDisplay, external: true },
  ];
  return (
    <section id="kontakt" aria-labelledby="kontakt-title" className="ls-contact">
      <div className="ls-wrap ls-contact-grid">
        <div>
          <h2 id="kontakt-title">{c.title}</h2>
          <p className="ls-contact-lead text-pretty">
            {c.sub} {c.reply}.
          </p>
          <ul className="ls-direct" aria-label={c.direct}>
            {direct.map(({ href, label, value, external }) => (
              <li key={href}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {label} <span>{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="ls-form">
          <QuoteForm form={c.form} locale={locale} privacyHref={routes.privacy[locale]} />
        </div>
      </div>
    </section>
  );
}
