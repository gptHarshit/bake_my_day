import { site, telHref, phoneShort, instaHref } from "../data/site";
import { MiniBun } from "./Sunny";

const links = [
  { href: "#special", label: "Special elements" },
  { href: "#cakes", label: "Cakes" },
  { href: "#indian-sweets", label: "Indian sweets" },
  { href: "#dry-cakes", label: "Dry cakes" },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__in">
        <a className="nav__brand" href="#top">
          {site.name}
        </a>
        <nav aria-label="Menu sections" className="nav__scroller">
          <ul className="nav__links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav__actions">
          {instaHref && (
            <a
              className="nav__insta"
              href={instaHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`BakeMyDay on Instagram, @${site.instagram}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4.6" />
                <circle cx="17.6" cy="6.4" r="1.25" />
              </svg>
            </a>
          )}
          {telHref && (
            <a className="btn btn--small" href={telHref}>
              Call {phoneShort}
            </a>
          )}
        </div>
      </div>
      <MiniBun className="nav__roller" />
    </header>
  );
}
