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
      invite: string;
      day: string;
      scroll: string;
      replay: string;
    };
    story: Block & {
      tagline: string;
      next: string;
      previous: string;
      swipeHint: string;
    };
    family: Block & {
      bride: string;
      groom: string;
      daughterOf: string;
      sonOf: string;
      granddaughterOf: string;
      grandsonOf: string;
      siblings: string;
      turnHint: string;
    };
    countdown: Block & {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
      arrived: string;
      saveDate: string;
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
      moreHint: string;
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
      dear: string;
      invite: string;
    };
    rsvp: Block & {
      dear: string;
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
      viewMore: string;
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
    line: "With love and grateful hearts",
    shloka:
      "Where two lives meet like water and shore, may every day ahead be gentle, luminous, and whole.",
    meaning: "Celebrating the union of two families and a lifetime together.",
  },

  opening: {
    heading: "A wedding on the shore",
    hint: "Take a quiet breath. Our celebration begins.",
    openButton: "Open the invitation",
    musicOn: "Play the waves",
    musicOff: "Hush the waves",
    specialFor: "Specially for",
  },

  nav: { menu: "Menu", close: "Close", back: "Back to shore" },

  notFound: {
    title: "This path drifted off course",
    text: "The link may be old or mistyped. Head back to the shore.",
    home: "Back to the invitation",
  },

  labels: {
    welcome: {
      eyebrow: "Welcome to",
      title: "Our Wedding",
      invite: "A journey of love begins here",
      day: "Wedding Day",
      scroll: "Scroll down",
      replay: "Write the names again",
    },
    story: {
      eyebrow: "Our story",
      title: "Where our waves first met",
      tagline: "Two hearts, one horizon.",
      next: "Next memory",
      previous: "Previous memory",
      swipeHint: "Swipe for our next chapter",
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
      turnHint: "Tap the card to meet the groom's family",
    },
    countdown: {
      eyebrow: "Counting the wave",
      title: "Every wave brings us closer",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      arrived: "The day has arrived",
      saveDate: "Save Date",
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
      moreHint: "Swipe to see more events",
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
      dear: "Dear",
      invite: "Send your love & blessings",
    },
    rsvp: {
      eyebrow: "Will you join us?",
      title: "Let us know you are coming",
      dear: "Dear",
      yes: "Joyfully, I will be there",
      no: "Sadly, I cannot come",
      hint: "Your reply rolls into a bottle and sails to us",
      deadline: "Please reply by",
      success: "Wonderful. We will save you a spot by the water.",
      declined: "You will be missed. Thank you for letting us know.",
      closed: "Replies have now closed. Please call us.",
    },
    moments: {
      eyebrow: "Our moments",
      title: "Shells we collected along the way",
      empty: "More moments are washing ashore soon.",
      viewMore: "View more moments",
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
