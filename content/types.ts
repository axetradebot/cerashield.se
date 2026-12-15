export type Theme = "dark" | "light" | "white" | "black";

export type Btn = { label: string; href: string };

export type Block =
  | {
      t: "hero";
      img?: string;
      title: string;
      sub?: string;
      alt?: string;
      // Shown on phones and tablets only
      eyebrow?: string;
      lead?: string;
      btns?: Btn[];
      stats?: { value: string; label: string }[];
    }
  | {
      t: "text";
      theme?: Theme;
      h?: string;
      hl?: 2 | 3 | 4;
      body?: string[];
      btn?: Btn;
      center?: boolean;
      img?: string;
      imgAlt?: string;
      imgHref?: string;
      bgImg?: string;
    }
  | {
      t: "acc";
      theme?: Theme;
      h?: string;
      img?: string;
      items: { title: string; body: string[] }[];
      btn?: Btn;
    }
  | { t: "gallery"; theme?: Theme; imgs: string[] }
  | {
      t: "cards";
      theme?: Theme;
      items: { title: string; img: string; href: string; cta: string; excerpt?: string }[];
    }
  | { t: "quotes"; theme?: Theme; h?: string; items: { q: string; by: string }[] }
  | { t: "img"; theme?: Theme; src: string; alt?: string; href?: string; narrow?: boolean }
  | {
      t: "team";
      theme?: Theme;
      h?: string;
      items: { name: string; role: string; img: string; link?: Btn }[];
    }
  | {
      t: "logos";
      theme?: Theme;
      h?: string;
      items: { name?: string; img: string; href?: string; lines?: string[] }[];
    }
  | { t: "cta"; theme?: Theme; h: string; btn: Btn }
  | { t: "buttons"; theme?: Theme; h?: string; items: Btn[] }
  | { t: "tiles"; theme?: Theme; items: { label: string; img?: string }[] };

export type Page = {
  title: string;
  description?: string;
  blocks: Block[];
};

export type Pages = Record<string, Page>;
