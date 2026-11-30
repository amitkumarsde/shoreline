"use client";

import { type ReactNode, useRef } from "react";
import { useFitName } from "@/lib/useFitName";

// A name that shrinks to fit its line, then wraps (see useFitName). Same behaviour everywhere.
export function FitName({
  as: Tag = "span",
  className = "",
  text,
  children,
}: {
  as?: "p" | "span" | "h3";
  className?: string;
  text: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useFitName(ref, text);
  return (
    // biome-ignore lint/suspicious/noExplicitAny: one ref for three tags
    <Tag ref={ref as any} className={`fit-name ${className}`}>
      {children ?? text}
    </Tag>
  );
}
