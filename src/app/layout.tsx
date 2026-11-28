import "@/styles/global.css";
import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import type { Metadata, Viewport } from "next";
import { Paper } from "@/components/shell/background/Paper";
import { Caustics } from "@/components/shell/background/Caustics";
import { PearlThread } from "@/components/shell/effects/PearlThread";
// fresh start: floating light dots and light leaks are off
// import { Bokeh } from "@/components/shell/effects/Bokeh";
// import { LightLeaks } from "@/components/shell/effects/LightLeaks";
import { PearlWatcher } from "@/components/shell/effects/PearlWatcher";
import { Reveal } from "@/components/shell/effects/Reveal";
import { SoundButton } from "@/components/shell/effects/SoundButton";
import { Header } from "@/components/shell/header/Header";
import { formatLongDate } from "@/lib/dates";
import { SCREEN_ID } from "@/lib/screen";
import { cormorant, figtree, pinyon } from "@/styles/fonts";

const { bride, groom, wedding } = userData;
const couple = `${bride.firstName} & ${groom.firstName}`;

export const metadata: Metadata = {
  title: {
    default: `${couple} · ${templateData.opening.heading}`,
    template: `%s · ${couple}`,
  },
  description: `${couple} invite you to their wedding on ${formatLongDate(wedding.date, wedding.timeZone)} in ${wedding.place}.`,
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf7f0",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${pinyon.variable} ${cormorant.variable} ${figtree.variable}`}
    >
      <head>
        {/* marks that scripts run, so content hidden for reveal is always visible without them */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: fixed one-line boot script, no user input
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        {/* Fills a phone screen; on a computer it sits inside a phone frame. */}
        <div className="stage">
          <div className="phone">
            <div className="device">
              <Paper />
              <div id={SCREEN_ID}>{children}</div>
              <Caustics />
              {/* <LightLeaks /> */}
              {/* <Bokeh /> */}
              <Header />
              <SoundButton />
              <PearlThread />
              <Reveal />
              <PearlWatcher />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
