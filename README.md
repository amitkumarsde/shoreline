# Shoreline

A premium wedding invitation website template for a **destination beach wedding**, built by Utsavy.

Guests open it on their phone, from a their own personal link. It walks them through the couple's celebration on a calm, timeless shore: sea, sky, sand and everything found on a beach. On a computer, the invitation sits inside a phone frame.

---

## Sections

The guest moves through these in order:

| # | Section | What it is |
|---|---|---|
| 0 | **Opening** | A short, simple moment that opens the invitation and greets the guest by name. |
| 1 | **Welcome** | The first screen: the couple's names, the date and the place. |
| 2 | **Story** | A few short milestones of how the couple met and came here. |
| 3 | **Family** | The parents, grandparents and siblings of both families, with a blessing. |
| 4 | **Countdown** | Days, hours and minutes left until the wedding. |
| 5 | **Celebrations** | Every event (such as mehendi, haldi, sangeet, wedding) with date, time, venue and dress code. Each guest sees only the events they are invited to. |
| 6 | **Venue** | Where it all happens, how to get there, and parking and travel tips. |
| 7 | **Wishes** | Blessings and messages from guests. |
| 8 | **Moments** | A gallery of the couple's photos, with a full-screen viewer. |
| 9 | **RSVP** | The guest replies: attending or not, which events, and how many people. |
| 10 | **Contacts** | Who to call or WhatsApp for help: family on both sides and a guest coordinator. |
| 11 | **Closing** | A thank-you and sign-off, with share and back-to-top. |

Throughout the invitation there is also:
- **Menu:** jump to any section.
- **Sound button:** soft background music and gentle action sounds, muted with one tap.
- **RSVP shortcut:** a quick way to reply from anywhere.

---

## Content

All text and details live in two typed files. Nothing is written inside the design code.

- **`content/template-data.ts`:** fixed Shoreline wording (titles, labels, buttons, messages), the same for every couple.
- **`content/user-data.ts`:** everything about this couple: names, families, date, events, venue, story, photos, guests, wishes and contacts.

---

## Run it

```bash
npm install
npm run dev      # live preview at http://localhost:3000
npm run build    # production build
npm run art      # prepare new images
```

---