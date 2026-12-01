import { Parallax } from "@/components/shell/effects/Parallax";
import { SkyClouds } from "@/components/ui/SkyClouds";
import { SkyTraffic } from "@/components/ui/SkyTraffic";

// The view through the arch, built only in code: pale blue sky with soft clouds, a hazy horizon where it meets
// glassy water. No image. Everything is gradients, blur and slow transforms.
export function WelcomeScene() {
  return (
    <Parallax speed={0.3} className="w-scene">
      <span className="w-sky" />
      <span className="w-cloud w-cloud-a" />
      <span className="w-cloud w-cloud-b" />
      <span className="w-cloud w-cloud-c" />
      <SkyClouds />
      <span className="w-water" />
      <span className="w-ripples w-ripples-a" />
      <span className="w-ripples w-ripples-b" />
      <span className="w-glint" />
      <span className="w-sheen w-sheen-l" />
      <span className="w-sheen w-sheen-r" />
      <span className="w-haze" />
      <SkyTraffic />
    </Parallax>
  );
}
