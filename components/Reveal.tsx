"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { setupReveal } from "@/lib/reveal";

export function Reveal() {
  const pathname = usePathname();
  useEffect(() => setupReveal(), [pathname]);
  return null;
}
