import local from "@/content/local-images.json";

const CDN = "https://images.squarespace-cdn.com/content/v1/65e6ae7f14f4fa0ccc40c9dd/";

// "~/..." paths point at the original image library. After `npm run images`
// they resolve to local copies in /public/img instead.
export function img(p: string, w = 1500): string {
  const l = (local as Record<string, string>)[p];
  if (l) return l;
  if (!p.startsWith("~/")) return p;
  const u = CDN + p.slice(2);
  return /\.gif$/i.test(p) ? u : `${u}?format=${w}w`;
}
