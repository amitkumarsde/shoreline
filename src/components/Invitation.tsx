import { type Invitee, userData } from "@content/user-data";
import { Celebrations } from "@/components/sections/celebrations/Celebrations";
import { Closing } from "@/components/sections/closing/Closing";
import { Contacts } from "@/components/sections/contacts/Contacts";
import { Countdown } from "@/components/sections/countdown/Countdown";
import { Family } from "@/components/sections/family/Family";
import { Moments } from "@/components/sections/moments/Moments";
import { Rsvp } from "@/components/sections/rsvp/Rsvp";
import { Story } from "@/components/sections/story/Story";
import { Venue } from "@/components/sections/venue/Venue";
import { Welcome } from "@/components/sections/welcome/Welcome";
import { Wishes } from "@/components/sections/wishes/Wishes";
import { OffscreenPause } from "@/components/shell/effects/OffscreenPause";
import { Opening } from "@/components/shell/opening/Opening";

export type Guest = Invitee;

// The whole invitation, in order. It is made for one person (the invitee); a guest link can override.
export function Invitation({ guest }: { guest?: Guest }) {
  const g = guest ?? userData.invitee;
  return (
    <>
      <Opening guestName={g.name} />
      <main className="content">
        <Welcome />
        <Story />
        <Family />
        <Countdown />
        <Celebrations allowed={g.allowedEvents} />
        <Venue />
        <Wishes guestName={g.name} />
        <Moments />
        <Rsvp guest={g} />
        <Contacts />
        <Closing guestName={g.name} />
      </main>
      <OffscreenPause />
    </>
  );
}
