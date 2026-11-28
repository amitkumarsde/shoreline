// Fixed text for the Shoreline theme.

type Block = { eyebrow: string; title: string };

export interface TemplateData {
  theme: string;
  credit: string;
  invocation: { line: string; shloka: string; meaning: string };
  opening: {
    heading: string;
    hint: string;
    openButton: string;
    musicOn: string;
    musicOff: string;
    specialFor: string;
  };
  nav: { menu: string; close: string; back: string };
  notFound: { title: string; text: string; home: string };
  labels: {
    welcome: Block & {
      day: string;
      invite: string;
      scroll: string;
      replay: string;
    };
    story: Block & { tagline: string; next: string; previous: string };
    family: Block & {
      bride: string;
      groom: string;
      daughterOf: string;
      sonOf: string;
      granddaughterOf: string;
      grandsonOf: string;
      siblings: string;
      knot: string;
    };
    countdown: Block & {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
      arrived: string;
      turn: string;
    };
    celebrations: Block & {
      dress: string;
      parking: string;
      viewVenue: string;
      addToCalendar: string;
      invitedTo: string;
      directions: string;
      next: string;
      previous: string;
    };
    venue: Block & {
      directions: string;
      copyAddress: string;
      copied: string;
      getThere: string;
      mapError: string;
    };
    wishes: Block & {
      tap: string;
      messagePlaceholder: string;
      send: string;
      empty: string;
      success: string;
    };
    rsvp: Block & {
      dear: string;
      letter: string;
      yes: string;
      no: string;
      hint: string;
      deadline: string;
      success: string;
      declined: string;
      closed: string;
    };
    moments: Block & {
      empty: string;
      close: string;
      next: string;
      previous: string;
    };
    contacts: Block & { call: string; whatsapp: string; support: string };
    closing: Block & { signoff: string; specialFor: string };
  };
}

export const templateData: TemplateData = {
  theme: "shoreline",
  credit: "Woven with love by Utsavy",

  invocation: {
    line: "Om Shri Ganeshaya Namah",
    shloka:
      "Vakratunda Mahakaya, Suryakoti Samaprabha. Nirvighnam Kuru Me Deva, Sarvakaryeshu Sarvada.",
    meaning:
      "O Lord of the curved trunk, bright as a million suns, clear our path and bless every beginning.",
  },

  opening: {
    heading: "A wedding on the shore",
    hint: "Slip off your shoes. The tide is coming in.",
    openButton: "Open the invitation",
    musicOn: "Play the waves",
    musicOff: "Hush the waves",
    specialFor: "Specially for",
  },

  nav: { menu: "Menu", close: "Close", back: "Back to shore" },

  notFound: {
    title: "This tide took a wrong turn",
    text: "The link may be old or mistyped. Head back to the shore.",
    home: "Back to the invitation",
  },

  labels: {
    welcome: {
      eyebrow: "Together with their families,",
      invite: "you are warmly invited to the wedding of",
      title: "Come walk the shoreline with us",
      day: "Wedding Day",
      scroll: "Scroll down",
      replay: "Write the names again",
    },
    story: {
      eyebrow: "Our story",
      title: "Where our waves first met",
      tagline: "Two hearts, one tide.",
      next: "Next memory",
      previous: "Previous memory",
    },
    family: {
      eyebrow: "Our families",
      title: "The shores that raised us",
      bride: "The bride",
      groom: "The groom",
      daughterOf: "Daughter of",
      sonOf: "Son of",
      granddaughterOf: "Granddaughter of",
      grandsonOf: "Grandson of",
      siblings: "With love from",
      knot: "Tie the knot again",
    },
    countdown: {
      eyebrow: "Until the tide turns",
      title: "Every wave brings us closer",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      arrived: "The day has arrived",
      turn: "Turn the hourglass",
    },
    celebrations: {
      eyebrow: "The celebrations",
      title: "Five days by the sea",
      dress: "What to wear",
      parking: "Parking tip",
      viewVenue: "See the venue",
      addToCalendar: "Save the date",
      invitedTo: "You are invited to",
      directions: "Directions",
      next: "Next celebration",
      previous: "Previous celebration",
    },
    venue: {
      eyebrow: "The venue",
      title: "Where sand meets celebration",
      directions: "Get directions",
      copyAddress: "Copy address",
      copied: "Address copied",
      getThere: "Getting there",
      mapError: "The map drifted away. Please use the address above.",
    },
    wishes: {
      eyebrow: "Your wishes",
      title: "A pearl for every wish",
      tap: "Swipe along the pearls to read more",
      messagePlaceholder: "Write your wish for us",
      send: "Send your wish",
      empty: "The string is waiting. Be the first to leave a wish.",
      success: "Your wish is a pearl on the string. Thank you.",
    },
    rsvp: {
      eyebrow: "Will you join us?",
      title: "Let us know you are coming",
      dear: "Dear",
      letter:
        "Your presence by the sea would make our day complete. Touch the line that is true for you.",
      yes: "Joyfully, I will be there",
      no: "Sadly, I cannot come",
      hint: "Your reply rolls into a bottle and sails to us",
      deadline: "Please reply by",
      success: "Wonderful. We will save you a spot by the water.",
      declined: "You will be missed. Thank you for letting us know.",
      closed: "The tide has gone out on replies. Please call us.",
    },
    moments: {
      eyebrow: "Our moments",
      title: "Shells we collected along the way",
      empty: "More moments are washing ashore soon.",
      close: "Close",
      next: "Next",
      previous: "Previous",
    },
    contacts: {
      eyebrow: "Need a hand?",
      title: "We are just a call away",
      call: "Call",
      whatsapp: "WhatsApp",
      support: "Guest support",
    },
    closing: {
      eyebrow: "Until we meet",
      title: "See you at the shore",
      signoff: "With love and salt air,",
      specialFor: "Made with love, specially for",
    },
  },
};
