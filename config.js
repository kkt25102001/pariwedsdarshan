/**
 * ============================================================================
 * PARITA WEDS DARSHAN — WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * Yahan se aap aasani se saari details (names, dates, venues, events, photos,
 * music) edit kar sakte hain bina HTML/CSS touch kiye.
 */

window.WEDDING_CONFIG = {
  // Couple Details
  bride: {
    firstName: "Parita",
    fullName: "Parita Sharma",
    parents: "D/o Smt. Sunita & Shri Rajesh Sharma",
    bio: "Graceful, warm-hearted, and always the life of every celebration. Ready to begin a lifetime of laughter and traditions.",
    photo: "assets/bride.jpg"
  },
  groom: {
    firstName: "Darshan",
    fullName: "Darshan Patel",
    parents: "S/o Smt. Meena & Shri Mahesh Patel",
    bio: "Kind, thoughtful, and endlessly supportive. Counting down every moment until he sees Parita walking down the aisle.",
    photo: "assets/groom.jpg"
  },

  // Wedding Metadata
  invocation: "॥ श्री गणेशाय नमः ॥",
  subtitleTop: "Together with their families",
  hashtag: "#ParitaWedsDarshan",
  weddingDateISO: "2027-02-14T19:00:00+05:30", // Format: YYYY-MM-DDTHH:mm:ss+05:30
  displayDate: "14th February 2027",
  displayCity: "Udaipur, Rajasthan",
  welcomeQuote:
    "Two souls, one heart, and a celebration woven with love, blessings, and timeless traditions. We warmly invite you and your family to grace our auspicious occasion.",

  // Family Hosts
  hosts: {
    brideFamily: "Sharma Family",
    groomFamily: "Patel Family",
    invitationNote: "Aapki snehmayi upasthiti hamare utsav ki shobha badhayegi."
  },

  // Couple Story Milestones
  story: [
    {
      date: "October 2023",
      title: "First Meet",
      description:
        "A chance introduction over festive chai turned a brief hello into hours of effortless conversation."
    },
    {
      date: "March 2024",
      title: "First Trip Together",
      description:
        "Watching the sunset over serene lakes, we realized how naturally our worlds fit together."
    },
    {
      date: "November 2025",
      title: "The Proposal",
      description:
        "Under a canopy of fairy lights and stars, Darshan asked the easiest question Parita ever answered."
    },
    {
      date: "February 2027",
      title: "Forever Begins",
      description:
        "Surrounded by family, friends, and sacred mantras, we take seven vows for a lifetime."
    }
  ],

  // Multi-day Wedding Events (each with its matching function image)
  events: [
    {
      id: "haldi",
      name: "Haldi & Mehendi",
      tag: "Day 1 • Morning & Afternoon",
      date: "Saturday, 13th Feb 2027",
      time: "10:30 AM onwards",
      venue: "Aangan Courtyard, Royal Heritage Resort",
      dressCode: "Shades of Marigold Yellow & Lime",
      themeColor: "haldi",
      image: "assets/haldi.jpg",
      description:
        "A joyful morning drenched in turmeric blessings, floral showers, folk songs, and intricate henna artistry.",
      mapQuery: "Udaipur, Rajasthan"
    },
    {
      id: "sangeet",
      name: "Sangeet & Cocktail",
      tag: "Day 1 • Evening",
      date: "Saturday, 13th Feb 2027",
      time: "7:30 PM onwards",
      venue: "Darbar Lawn, Royal Heritage Resort",
      dressCode: "Indo-Western Glam / Shimmer",
      themeColor: "sangeet",
      image: "assets/sangeet.jpg",
      description:
        "An unforgettable night of choreographed family dances, live dhol beats, music, and celebratory feasts.",
      mapQuery: "Udaipur, Rajasthan"
    },
    {
      id: "wedding",
      name: "Baraat & Shubh Vivah",
      tag: "Day 2 • Evening Muhurat",
      date: "Sunday, 14th Feb 2027",
      time: "Baraat 5:30 PM • Pheras 7:30 PM",
      venue: "Lotus Mandap, Royal Heritage Resort",
      dressCode: "Royal Traditional Ethnic",
      themeColor: "vivah",
      image: "assets/vivah.jpg",
      description:
        "Witness the grand Baraat arrival, Varmala under fireworks, and sacred Saat Pheras around the holy fire.",
      mapQuery: "Udaipur, Rajasthan"
    },
    {
      id: "reception",
      name: "Grand Reception",
      tag: "Day 2 • Night",
      date: "Sunday, 14th Feb 2027",
      time: "9:00 PM onwards",
      venue: "Grand Ballroom, Royal Heritage Resort",
      dressCode: "Regal Pastels & Formal Attire",
      themeColor: "reception",
      image: "assets/reception.jpg",
      description:
        "Join us for dinner, blessings, and warm conversations as we celebrate the newlyweds.",
      mapQuery: "Udaipur, Rajasthan"
    }
  ],

  // Main Venue Details
  venue: {
    name: "Royal Heritage Palace & Resort",
    addressLine1: "Lake Pichola Road, Ambamata",
    addressLine2: "Udaipur, Rajasthan 313001",
    directionsNote: "25 mins from Maharana Pratap Airport • Valet Parking Available",
    googleMapsUrl: "https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan",
    embedMapUrl:
      "https://www.google.com/maps?q=Lake+Pichola+Udaipur+Rajasthan&output=embed"
  },

  // Background Music (Optional MP3 URL; if empty, built-in soothing sitar/chime synth plays)
  audio: {
    mp3Url: ""
  }
};
