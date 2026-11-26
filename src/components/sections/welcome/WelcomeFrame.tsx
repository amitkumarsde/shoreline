import Image from "next/image";
import { IMAGES } from "@/lib/images";

// The arch, columns and flowers in front of the scene: one transparent image. Its opening is clear,
// so the sky and water built in code show through.
export function WelcomeFrame() {
  return (
    <div className="w-frame" aria-hidden="true">
      <Image
        src={IMAGES["arch-frame"]}
        alt=""
        fill
        priority
        quality={85}
        sizes="(min-width: 600px) 375px, 100vw"
        className="w-frame-img"
      />
    </div>
  );
}
