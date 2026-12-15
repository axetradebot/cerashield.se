import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "@/content";
import { Blocks } from "@/components/Blocks";
import { SwedenContact } from "@/components/Chrome";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((k) => ({ slug: k ? k.split("/") : [] }));
}

const keyOf = (slug?: string[]) => (slug || []).map(decodeURIComponent).join("/");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = keyOf((await params).slug);
  const page = pages[key];
  if (!page) return {};
  return {
    title: key === "" ? page.title : `${page.title} | Cerashield`,
    description: page.description,
    alternates: { canonical: "/" + key },
    openGraph: { title: page.title, description: page.description, locale: "sv_SE", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const key = keyOf((await params).slug);
  const page = pages[key];
  if (!page) notFound();
  return (
    <>
      {key === "contact" && <SwedenContact />}
      <Blocks blocks={page.blocks} />
    </>
  );
}
