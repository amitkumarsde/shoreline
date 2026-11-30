// Everything specific to this couple. Placeholder values, replace per wedding.

// The person this invitation is made for, and the events and seats they are invited to.
export interface Invitee {
  slug: string;
  name: string;
  allowedEvents: string[];
  maxGuests: number;
}

interface Contact {
  name: string;
  relation: string;
  phone: string;
  whatsapp: string;
}

interface Person {
  firstName: string;
  fullName: string;
  familyName: string;
  parents: string[];
  grandparents: string[];
  siblings: string[];
  contact: Contact;
}

interface EventItem {
  id: string;
  name: string;
  start: string;
  end: string;
  venue: {
    name: string;
    area: string;
    address: string;
    mapsQuery: string;
    parkingTip: string;
  };
  dress: { text: string; swatches: string[] };
  image: string;
}

export interface UserData {
  bride: Person;
  groom: Person;
  wedding: {
    date: string;
    countdownTarget: string;
    timeZone: string;
    city: string;
    place: string;
    destination: string;
    rsvpDeadline: string;
    supportContact: Contact;
    music: { url: string; title: string };
  };
  events: EventItem[];
  story: { when: string; title: string; text: string }[];
  travel: { mode: string; name: string; note: string }[];
  gallery: { image: string; alt: string }[];
  wishes: { name: string; message: string }[];
  invitee: Invitee;
  guests: Invitee[];
  images: { hero: string; venue: string };
}

const venue = {
  name: "Azure Cove Resort",
  address: "Beach Road, Varca, South Goa 403721",
  mapsQuery: "Azure Cove Resort Varca Goa",
};

export const userData: UserData = {
  bride: {
    firstName: "Aarvi",
    fullName: "Aarvi Rai",
    familyName: "Rai",
    parents: ["Anita Rai", "Rohan Rai"],
    grandparents: ["Kamla Rai", "Suresh Rai"],
    siblings: ["Ishaan Rai"],
    contact: {
      name: "Ishaan Rai",
      relation: "Bride's brother",
      phone: "+919800000001",
      whatsapp: "+919800000001",
    },
  },
  groom: {
    firstName: "Aarav",
    fullName: "Aarav Raj",
    familyName: "Raj",
    parents: ["Divya Raj", "Vikram Raj"],
    grandparents: ["Leela Raj", "Gopal Raj"],
    siblings: ["Tara Raj"],
    contact: {
      name: "Tara Raj",
      relation: "Groom's sister",
      phone: "+919800000002",
      whatsapp: "+919800000002",
    },
  },

  wedding: {
    date: "2027-02-20",
    countdownTarget: "2027-02-20T17:30:00+05:30",
    timeZone: "Asia/Kolkata",
    city: "Goa",
    place: "Varca, Goa",
    destination: "Varca Beach, South Goa",
    rsvpDeadline: "2027-01-15",
    supportContact: {
      name: "Neha Joshi",
      relation: "Guest coordinator",
      phone: "+919800000003",
      whatsapp: "+919800000003",
    },
    music: { url: "/audio/shoreline.mp3", title: "Shoreline" },
  },

  events: [
    {
      id: "haldi",
      name: "Haldi",
      start: "2027-02-17T16:00:00+05:30",
      end: "2027-02-17T20:00:00+05:30",
      venue: {
        ...venue,
        area: "Shell Courtyard",
        parkingTip: "Park at the main entrance, the courtyard is a short walk.",
      },
      dress: {
        text: "Wear white or yellow you do not mind staining",
        swatches: ["#F4C542", "#FFFFFF", "#F6EAD7"],
      },
      image: "/images/events/haldi.webp",
    },
    {
      id: "mehendi",
      name: "Mehendi",
      start: "2027-02-18T10:00:00+05:30",
      end: "2027-02-18T13:00:00+05:30",
      venue: {
        ...venue,
        area: "Palm Lawn",
        parkingTip: "Use the north gate lot and take the buggy to the lawn.",
      },
      dress: {
        text: "Breezy pastels, bare feet welcome",
        swatches: ["#BFE3F0", "#F6EAD7", "#E8B7B0"],
      },
      image: "/images/events/mehendi.webp",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      start: "2027-02-19T19:00:00+05:30",
      end: "2027-02-19T23:30:00+05:30",
      venue: {
        ...venue,
        area: "Sunset Deck",
        parkingTip: "Valet is available at the main entrance after 6 pm.",
      },
      dress: {
        text: "Sea-blue glamour, sequins encouraged",
        swatches: ["#1F6FA8", "#7FC4D9", "#D9B26F"],
      },
      image: "/images/events/sangeet.webp",
    },
    {
      id: "pheras",
      name: "Wedding Ceremony",
      start: "2027-02-20T17:30:00+05:30",
      end: "2027-02-20T20:00:00+05:30",
      venue: {
        ...venue,
        area: "Beachfront Mandap",
        parkingTip: "Shuttles run from the main gate every 10 minutes.",
      },
      dress: {
        text: "Traditional Indian, ivory, coral and gold",
        swatches: ["#FFF8EC", "#E9806E", "#C9A24B"],
      },
      image: "/images/events/pheras.webp",
    },
    {
      id: "brunch",
      name: "Farewell Brunch",
      start: "2027-02-21T11:00:00+05:30",
      end: "2027-02-21T14:00:00+05:30",
      venue: {
        ...venue,
        area: "Garden Terrace",
        parkingTip: "Plenty of parking at the main entrance.",
      },
      dress: {
        text: "Relaxed resort wear",
        swatches: ["#FFFFFF", "#BFE3F0", "#A8C9A0"],
      },
      image: "/images/events/brunch.webp",
    },
  ],

  story: [
    {
      when: "2018",
      title: "A chance hello",
      text: "Mutual friends, a crowded beach cafe.",
    },
    {
      when: "2020",
      title: "Letters across the miles",
      text: "Two cities, endless late-night calls.",
    },
    {
      when: "2023",
      title: "Under the stars",
      text: "He asked, she laughed, then said yes.",
    },
    {
      when: "2027",
      title: "Forever begins",
      text: "Surrounded by you, by the sea.",
    },
  ],

  travel: [
    {
      mode: "Flight",
      name: "Goa Dabolim Airport (GOI)",
      note: "About 35 minutes by taxi to the venue.",
    },
    {
      mode: "Train",
      name: "Madgaon Junction",
      note: "20 minutes by cab, prepaid taxis available.",
    },
  ],

  gallery: [
    {
      image: "/images/gallery/01.webp",
      alt: "The couple laughing on the shore",
    },
    { image: "/images/gallery/02.webp", alt: "Hands held at sunset" },
    { image: "/images/gallery/03.webp", alt: "Walking along white sand" },
    { image: "/images/gallery/04.webp", alt: "A quiet moment by the waves" },
    {
      image: "/images/gallery/05.webp",
      alt: "Dancing with friends at a celebration",
    },
    { image: "/images/gallery/06.webp", alt: "The couple with their families" },
  ],

  wishes: [
    {
      name: "Nani",
      message:
        "May your life together be as endless, gentle, and radiant as the sea at dawn, carrying you through every season with warmth and grace.",
    },
    {
      name: "Rhea & Kabir",
      message:
        "Can't wait to celebrate by the shore and dance under the stars with you both all night!",
    },
    {
      name: "Uncle Sunil",
      message:
        "Wishing you a lifetime of calm waters, shared laughter, and quiet mornings together.",
    },
    {
      name: "Meera & Dev",
      message:
        "From college corridors to Varca Beach—so thrilled to witness this beautiful next chapter of your lives.",
    },
    {
      name: "Dadi",
      message:
        "May your home always be filled with kindness, patience, and the gentle joy you bring to everyone around you.",
    },
    {
      name: "Ananya",
      message:
        "Counting down the days to sunset cocktails, bare feet in the sand, and celebrating the two of you!",
    },
    {
      name: "Rohan & Priya",
      message:
        "Here is to endless adventures, warm evenings by the sea, and a love that only deepens with every passing year.",
    },
    {
      name: "Vikram Mama",
      message:
        "Blessings for a joyful wedding and a lifetime of harmony, laughter, and togetherness.",
    },
  ],

  invitee: {
    slug: "amit-kumar",
    name: "Amit Kumar",
    allowedEvents: ["mehendi", "haldi", "sangeet", "pheras", "brunch"],
    maxGuests: 4,
  },

  guests: [
    {
      slug: "sharma-family",
      name: "The Sharma Family",
      allowedEvents: ["mehendi", "haldi", "sangeet", "pheras", "brunch"],
      maxGuests: 4,
    },
    {
      slug: "rhea-kabir",
      name: "Rhea & Kabir",
      allowedEvents: ["sangeet", "pheras"],
      maxGuests: 2,
    },
    {
      slug: "uncle-sunil",
      name: "Sunil Uncle",
      allowedEvents: ["pheras", "brunch"],
      maxGuests: 2,
    },
  ],

  images: {
    hero: "/images/hero.webp",
    venue: "/images/venue.webp",
  },
};
