import stoneArchFrame from "@/assets/stone_arch_frame.png";

export const IMAGES = {
  "arch-frame": stoneArchFrame,
} as const;

export type ImageName = keyof typeof IMAGES;
