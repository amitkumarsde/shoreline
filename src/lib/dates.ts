// Date formatting in the wedding's own time zone.

const at = (isoDate: string) => new Date(`${isoDate}T12:00:00Z`);

/** "20 February 2027" from "2027-02-20". */
export function formatLongDate(isoDate: string, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(at(isoDate));
}

/** "Saturday, 20th February 2027" for the invitation line. */
export function formatInviteDate(isoDate: string, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).formatToParts(at(isoDate));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = Number(get("day"));
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
          ? "rd"
          : "th";
  return `${get("weekday")}, ${day}${suffix} ${get("month")} ${get("year")}`;
}

/** "Wednesday, 17 February" for an event start. */
export function formatEventDay(iso: string, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone,
  }).format(new Date(iso));
}

/** "4:00 – 8:00 pm" in the wedding's time zone. */
export function formatTimeRange(start: string, end: string, timeZone: string) {
  const f = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  });
  const [a, b] = [f.format(new Date(start)), f.format(new Date(end))].map((s) =>
    s.replace(/\s?(AM|PM)/, " $1").toLowerCase(),
  );
  const [ta, pa] = a.split(" ");
  const [tb, pb] = b.split(" ");
  return pa === pb ? `${ta} – ${tb} ${pb}` : `${a} – ${b}`;
}
