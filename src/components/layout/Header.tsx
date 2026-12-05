import Link from "next/link";
import type { Dictionary } from "@/i18n";
import { routes, otherLocale, type Locale } from "@/i18n/config";
import { Logo } from "@/components/Logo";

/** Floating pill header.
 *  route: the page's key in `routes`, or null for a page without a translation.
 *  localContact: the page has its own #kontakt section. */
export function Header({
  locale,
  dict,
  route = "home",
  localContact = false,
}: {
  locale: Locale;
  dict: Dictionary;
  route?: keyof typeof routes | null;
  localContact?: boolean;
}) {
  const home = routes.home[locale];
  const anchor = (id: string) => (route === "home" ? `#${id}` : `${home}#${id}`);
  const links = [
    { href: anchor("hinnad"), label: dict.nav.pricing },
    { href: anchor("naidised"), label: dict.nav.samples },
    { href: anchor("protsess"), label: dict.nav.process },
    { href: anchor("kkk"), label: dict.nav.faq },
  ];
  const other = otherLocale(locale);

  return (
    <>
      <header className="ls-header">
        <a
          href="#sisu"
          className="sr-only pointer-events-auto focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-40 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {dict.nav.skip}
        </a>
        <div className="ls-bar">
          <Link href={home} aria-label={dict.nav.home} className="ls-pill ls-logo text-lg text-ink">
            <Logo />
          </Link>
          <nav aria-label={dict.nav.label} className="ls-pill">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="ls-hide">
                {l.label}
              </a>
            ))}
            <Link href={routes[route ?? "home"][other]} hrefLang={other} lang={other}>
              <span>{dict.nav.languageShort}</span>
              <span className="sr-only">, {dict.nav.language}</span>
            </Link>
            <a href={localContact ? "#kontakt" : anchor("kontakt")} className="ls-go">
              {dict.nav.cta}
            </a>
          </nav>
        </div>
      </header>
      {/* Pages without the mint hero need room under the floating header. */}
      {route !== "home" && <div className="ls-spacer" aria-hidden="true" />}
    </>
  );
}
