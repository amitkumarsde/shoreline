import weddingArchFrame from "@/assets/wedding_arch_frame.webp";

export const IMAGES = {
  "arch-frame": weddingArchFrame,
} as const;

export type ImageName = keyof typeof IMAGES;
