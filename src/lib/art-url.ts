import type { PAGE_ART } from "@/lib/art/page-art";

// Links to the cached artwork files (safe in client components: no drawing code is loaded).
export type ArtName = keyof typeof PAGE_ART;

/** The file's address, e.g. for an <img src>. */
export const artSrc = (name: ArtName) => `/art/${name}.svg`;

/** A CSS url() for backgrounds. */
export const artUrl = (name: ArtName) => `url("${artSrc(name)}")`;
