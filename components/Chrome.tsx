/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { nav, site } from "@/content/site";
import { img } from "@/lib/img";
import { A } from "./Blocks";

function NavList({ mobile }: { mobile?: boolean }) {
  return (
    <ul className={mobile ? "nav-mobile-list" : "nav-list"}>
      {nav.map((item) =>
        item.children ? (
          <li key={item.label} className="has-children">
            {mobile ? (
              <details>
                <summary>{item.label}</summary>
                <ul>
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href}>{c.label}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <>
                <button type="button" aria-haspopup="true">
                  {item.label}
                </button>
                <ul className="dropdown">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href}>{c.label}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ) : (
          <li key={item.label}>
            <Link href={item.href!}>{item.label}</Link>
          </li>
        )
      )}
    </ul>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo-link" aria-label="Cerashield, till startsidan">
          <img src={img(site.logo, 500)} alt="Cerashield" />
        </Link>
        <nav className="nav-desktop" aria-label="Huvudmeny">
          <NavList />
        </nav>
        <div className="header-actions">
          <span className="lang">
            Svenska · <a href={site.englishSite}>English</a>
          </span>
          <Link href="/policy-centre" className="btn btn-light">
            Villkor (PDF)
          </Link>
        </div>
        <details className="nav-mobile">
          <summary aria-label="Meny">
            <span />
            <span />
            <span />
          </summary>
          <nav aria-label="Mobilmeny">
            <NavList mobile />
            <p className="lang">
              Svenska · <a href={site.englishSite}>English</a>
            </p>
            <Link href="/policy-centre" className="btn btn-light">
              Villkor (PDF)
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  const se = site.sweden;
  const phone = se.phone || site.headOffice.phone;
  const email = se.email || site.headOffice.email;
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Link href="/">
            <img className="footer-logo" src={img(site.footerLogo, 500)} alt="Cerashield" />
          </Link>
          {se.company && (
            <p>
              {se.company}
              {se.orgNumber ? `, org.nr ${se.orgNumber}` : ""}
            </p>
          )}
          {se.address && <p>{se.address}</p>}
          <p>{phone}</p>
          <p>
            <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p className="social">
            {site.social.map((s) => (
              <A key={s.label} href={s.href}>
                {s.label}
              </A>
            ))}
          </p>
        </div>
        <nav aria-label="Sidfot">
          {nav.map((item) => (
            <div key={item.label} className="footer-col">
              {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
              {item.children?.map((c) => (
                <Link key={c.href} href={c.href} className="sub">
                  {c.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap footer-bottom">
        <span>Copyright © {new Date().getFullYear()} CeraShield SLU</span>
        <span>
          <Link href="/policy-centre">Policycenter</Link> · <Link href="/iso">ISO</Link>
        </span>
      </div>
    </footer>
  );
}

export function SwedenContact() {
  const se = site.sweden;
  if (!se.company && !se.phone && !se.email) return null;
  return (
    <section className="sec light">
      <div className="wrap narrow rich">
        <h3>CERASHIELD SVERIGE</h3>
        {se.company && <p>{se.company}</p>}
        {se.contactName && <p>Kontakt: {se.contactName}</p>}
        {se.address && <p>{se.address}</p>}
        {se.phone && (
          <p>
            Tel: <a href={`tel:${se.phone.replace(/\s/g, "")}`}>{se.phone}</a>
          </p>
        )}
        {se.email && (
          <p>
            <a href={`mailto:${se.email}`}>{se.email}</a>
          </p>
        )}
      </div>
    </section>
  );
}
