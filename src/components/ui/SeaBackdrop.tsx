import { MarbleFloor } from "./MarbleFloor";
import { SkyClouds } from "./SkyClouds";
import { SkyTraffic } from "./SkyTraffic";

// The ONE background used by every section from Story onward, the same sky as Welcome's frame: sky, sun, clouds,
// glassy water, sailboats, gulls, and the white marble floor (its height is the --floor-h token, taken from Welcome's frame).
export function SeaBackdrop() {
  return (
    <div className="sea-backdrop" aria-hidden="true">
      <span className="w-sky" />
      <span className="w-sunglow" />
      <span className="w-sun" />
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
      <MarbleFloor />
    </div>
  );
}
