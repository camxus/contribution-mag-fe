"use client";

import { motion } from "framer-motion";
import type { WpImage } from "@/lib/content";
import { toWpImage } from "@/lib/content";

export interface ResponsiveImageProps {
  image: WpImage | string;
  sizes: string;
  className?: string;
  loading?: "lazy" | "eager";
  decoding?: "async";
  width?: number;
  height?: number;
  alt?: string;
  [key: string]: unknown;
}

export function buildSrcSet(image: WpImage | null | undefined): string {
  if (!image) return "";

  const sizeList = image.sizes ? Object.values(image.sizes) : [];
  const sorted = [...sizeList].sort((a, b) => a.width - b.width);

  return [...sorted, image]
    .filter((entry) => Boolean(entry.source_url))
    .map((entry) => `${entry.source_url} ${entry.width ?? image.width ?? 1200}w`)
    .join(", ");
}

export function ResponsiveImage({
  image: raw,
  sizes,
  className,
  loading = "lazy",
  decoding = "async",
  width,
  height,
  alt,
  ...rest
}: ResponsiveImageProps) {
  const image = typeof raw === "string" ? toWpImage(raw) : raw;

  return (
    <motion.img
      {...rest}
      src={image.source_url}
      srcSet={buildSrcSet(image) || undefined}
      sizes={sizes}
      alt={alt ?? (image.alt_text || "")}
      loading={loading}
      decoding={decoding}
      width={width ?? image.width}
      height={height ?? image.height}
      className={className}
    />
  );
}
