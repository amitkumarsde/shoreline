import { userData } from "@content/user-data";
import { ImageResponse } from "next/og";
import { formatLongDate } from "@/lib/dates";

// The preview image shown when the link is shared (WhatsApp, Messages).
export const alt = "Wedding invitation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { bride, groom, wedding } = userData;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(180deg, #eaf5fa 0%, #cde9f2 48%, #9fd3e6 58%, #f6f2ea 60%, #f6f2ea 100%)",
        color: "#0e2740",
      }}
    >
      <div
        style={{ fontSize: 96, fontFamily: "serif" }}
      >{`${bride.firstName} & ${groom.firstName}`}</div>
      <div style={{ fontSize: 34, marginTop: 24, color: "#3c5a78" }}>
        {`${formatLongDate(wedding.date, wedding.timeZone)} · ${wedding.place}`}
      </div>
    </div>,
    size,
  );
}
