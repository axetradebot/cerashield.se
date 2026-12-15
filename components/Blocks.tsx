/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";
import type { Block, Btn } from "@/content/types";
import { img } from "@/lib/img";

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

export function A({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (isExternal(href)) {
    const web = href.startsWith("http");
    return (
      <a href={href} className={className} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function Button({ btn }: { btn: Btn }) {
  return (
    <A href={btn.href} className="btn">
      {btn.label}
    </A>
  );
}

// Inline markup: **bold** and [text](href)
function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++}>{m[1]}</strong>);
    else
      out.push(
        <A key={k++} href={m[3]}>
          {m[2]}
        </A>
      );
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Body lines: "• " = bullet, "## " = subheading, anything else = paragraph
export function Rich({ body }: { body?: string[] }) {
  if (!body?.length) return null;
  const out: ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (bullets.length) {
      out.push(
        <ul key={"u" + out.length}>
          {bullets.map((b, i) => (
            <li key={i}>{inline(b)}</li>
          ))}
        </ul>
      );
      bullets = [];
    }
  };
  for (const line of body) {
    if (line.startsWith("• ")) {
      bullets.push(line.slice(2));
      continue;
    }
    flush();
    if (line.startsWith("## ")) out.push(<h4 key={"h" + out.length}>{line.slice(3)}</h4>);
    else out.push(<p key={"p" + out.length}>{inline(line)}</p>);
  }
  flush();
  return <div className="rich">{out}</div>;
}

function H({ level, children }: { level?: 2 | 3 | 4; children: ReactNode }) {
  const Tag = (`h${level || 2}`) as "h2" | "h3" | "h4";
  return <Tag>{children}</Tag>;
}

function Pic({ src, alt, href, w }: { src: string; alt?: string; href?: string; w?: number }) {
  const el = <img src={img(src, w)} alt={alt || ""} loading="lazy" />;
  return href ? <A href={href}>{el}</A> : el;
}

function BlockView({ b, first }: { b: Block; first: boolean }) {
  const theme = "theme" in b && b.theme ? b.theme : "white";
  switch (b.t) {
    case "hero":
      return (
        <section className={`hero ${b.stats || b.btns ? "hero-rich" : ""}`}>
          {b.img && <img src={img(b.img, 2500)} alt={b.alt || ""} />}
          <div className="hero-text">
            {b.sub && <p className="hero-sub">{b.sub}</p>}
            {b.eyebrow && <p className="hero-eyebrow hero-m">{b.eyebrow}</p>}
            <h1>{b.title}</h1>
            {b.lead && <p className="hero-lead hero-m">{b.lead}</p>}
            {b.btns && (
              <div className="hero-btns hero-m">
                {b.btns.map((x, i) => (
                  <A key={i} href={x.href} className={i === 0 ? "btn" : "btn btn-ghost"}>
                    {x.label}
                  </A>
                ))}
              </div>
            )}
            {b.stats && (
              <dl className="hero-stats hero-m">
                {b.stats.map((x, i) => (
                  <div key={i}>
                    <dt>{x.value}</dt>
                    <dd>{x.label}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      );

    case "text": {
      const split = b.img && !b.center;
      const Heading = first && b.h ? <h1 className={`as-h${b.hl || 2}`}>{b.h}</h1> : b.h ? <H level={b.hl}>{b.h}</H> : null;
      return (
        <section
          className={`sec ${theme} ${b.center ? "center" : ""}`}
          style={b.bgImg ? { backgroundImage: `url("${img(b.bgImg, 1500)}")` } : undefined}
          data-bg={b.bgImg ? "1" : undefined}
        >
          <div className={`wrap ${split ? "split" : "narrow"}`}>
            {split && (
              <div className="split-img">
                <Pic src={b.img!} alt={b.imgAlt} href={b.imgHref} />
              </div>
            )}
            <div>
              {Heading}
              <Rich body={b.body} />
              {b.btn && <Button btn={b.btn} />}
              {b.img && b.center && (
                <div className="below-img">
                  <Pic src={b.img} alt={b.imgAlt} href={b.imgHref} />
                </div>
              )}
            </div>
          </div>
        </section>
      );
    }

    case "acc":
      return (
        <section className={`sec ${theme}`}>
          <div className={`wrap ${b.img ? "split" : "narrow"}`}>
            {b.img && (
              <div className="split-img">
                <Pic src={b.img} alt={b.h} />
              </div>
            )}
            <div>
              {b.h && <h3 className="eyebrow">{b.h}</h3>}
              <div className="acc">
                {b.items.map((it, i) => (
                  <details key={i}>
                    <summary>{it.title}</summary>
                    <Rich body={it.body} />
                  </details>
                ))}
              </div>
              {b.btn && <Button btn={b.btn} />}
            </div>
          </div>
        </section>
      );

    case "gallery":
      return (
        <section className={`sec ${theme}`}>
          <div className="wrap gallery">
            {b.imgs.map((s, i) => (
              <a key={i} href={img(s, 2500)} target="_blank" rel="noopener noreferrer">
                <img src={img(s, 750)} alt="" loading="lazy" />
              </a>
            ))}
          </div>
        </section>
      );

    case "cards":
      return (
        <section className={`sec ${theme}`}>
          <div className={`wrap cards ${b.items.some((i) => i.excerpt) ? "posts" : ""}`}>
            {b.items.map((it, i) => (
              <A key={i} href={it.href} className="card">
                <img src={img(it.img, 750)} alt="" loading="lazy" />
                <div className="card-body">
                  <h3>{it.title}</h3>
                  {it.excerpt && <p>{it.excerpt}</p>}
                  <span className="card-cta">{it.cta}</span>
                </div>
              </A>
            ))}
          </div>
        </section>
      );

    case "quotes":
      return (
        <section className={`sec ${theme}`}>
          <div className="wrap">
            {b.h && <h2 className="center-h">{b.h}</h2>}
            <div className="quotes">
              {b.items.map((it, i) => (
                <figure key={i}>
                  <blockquote>”{it.q}”</blockquote>
                  <figcaption>{it.by}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      );

    case "img":
      return (
        <section className={`sec ${theme} ${b.narrow ? "" : "flush"}`}>
          <div className={b.narrow ? "wrap narrow img-narrow" : "img-full"}>
            <Pic src={b.src} alt={b.alt} href={b.href} w={b.narrow ? 1500 : 2500} />
          </div>
        </section>
      );

    case "team":
      return (
        <section className={`sec ${theme}`}>
          <div className="wrap">
            {b.h && <h2 className="center-h">{b.h}</h2>}
            <div className="team">
              {b.items.map((p, i) => (
                <div key={i} className="person">
                  <img src={img(p.img, 500)} alt={p.name} loading="lazy" />
                  <h3>{p.name}</h3>
                  <p>{p.role}</p>
                  {p.link && <A href={p.link.href}>{p.link.label}</A>}
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "logos":
      return (
        <section className={`sec ${theme}`}>
          <div className="wrap">
            {b.h && <h2 className="center-h small">{b.h}</h2>}
            <div className="logos">
              {b.items.map((l, i) => (
                <div key={i} className="logo">
                  <Pic src={l.img} alt={l.name} href={l.href} w={500} />
                  {l.name && <p className="logo-name">{l.href ? <A href={l.href}>{l.name}</A> : l.name}</p>}
                  {l.lines?.map((x, j) => (
                    <p key={j}>{x}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "cta":
      return (
        <section className={`sec ${theme} center`}>
          <div className="wrap narrow">
            <h3>{b.h}</h3>
            <Button btn={b.btn} />
          </div>
        </section>
      );

    case "buttons":
      return (
        <section className={`sec ${theme} center`}>
          <div className="wrap narrow">
            {b.h && <h3>{b.h}</h3>}
            <div className="btn-row">
              {b.items.map((x, i) => (
                <Button key={i} btn={x} />
              ))}
            </div>
          </div>
        </section>
      );

    case "tiles":
      return (
        <section className={`sec ${theme}`}>
          <div className="wrap tiles">
            {b.items.map((x, i) => (
              <div key={i} className="tile">
                {x.img && <img src={img(x.img, 750)} alt={x.label} loading="lazy" />}
                <p>{x.label}</p>
              </div>
            ))}
          </div>
        </section>
      );
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  // The page's single <h1>: the hero title, or else the first text heading.
  const hasHero = blocks.some((b) => b.t === "hero");
  const h1Index = hasHero ? -1 : blocks.findIndex((b) => b.t === "text" && !!b.h);
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} first={i === h1Index} />
      ))}
    </>
  );
}
