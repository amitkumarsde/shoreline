// "Add to calendar": a small .ics file that every phone calendar understands.

type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  location: string;
  details: string;
};

const stamp = (iso: string) =>
  new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
const icsText = (text: string) =>
  text.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");

export function icsFor(e: CalendarEvent) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shoreline//Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@shoreline`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${stamp(e.end)}`,
    `SUMMARY:${icsText(e.title)}`,
    `LOCATION:${icsText(e.location)}`,
    `DESCRIPTION:${icsText(e.details)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Saves the event as an .ics file; phones open it straight in the calendar. */
export function saveToCalendar(e: CalendarEvent) {
  const url = URL.createObjectURL(
    new Blob([icsFor(e)], { type: "text/calendar;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.id}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
