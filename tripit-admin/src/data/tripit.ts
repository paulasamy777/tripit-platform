import type {
  AfterTripFeature,
  DestinationItem,
  GalleryItem,
  LeavingSoonTrip,
  NavItem,
  ProcessStep,
  StatMetric,
} from "~/types/tripit";

/** Every headline number on the site. Change it here, it changes everywhere. */
export const SITE_STATS = {
  foundedYear: 2021,
  yearsOnTheRoad: 5,
  students: 4800,
  trips: 62,
  schools: 38,
  photos: 128,
  films: 14,
} as const;

export const SITE_CONFIG = {
  name: "Tripit",
  parentCompany: "MK Agency",
  tagline: "You name it, we trip it.",
  title: "Tripit — Your Senior Trip, Made Legendary",
  description: `Tripit is the senior trips side of MK Agency. We run the schedule, the buses, the rooms, and the payments across Ain Sokhna, Fayoum, Ras Sudr, and Galala — trusted by ${SITE_STATS.schools} partner schools and ${SITE_STATS.students.toLocaleString("en-US")}+ students since ${SITE_STATS.foundedYear}.`,
  instagramHandle: "@tripit.eg",
  tiktokHandle: "@tripit.eg",
  logo: {
    src: "/logo/Tripit-Logo-Yellow.png",
    alt: "Tripit logo",
    width: 503,
    height: 536,
  },
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Trips", targetId: "who-we-are" },
  { label: "Destinations", targetId: "destinations" },
  { label: "For schools", targetId: "for-schools" },
  { label: "Films", targetId: "past-trips" },
];

/** 1200×630 social-share card (what WhatsApp / Facebook / X render). */
export const OG_IMAGE = {
  src: "/og.jpg",
  alt: "Tripit — Your senior trip, made legendary.",
  width: 1200,
  height: 630,
} as const;

export const HERO_MEDIA = {
  src: "/images/Tripit-Home_01_Hero_Jetski.jpg",
  alt: "Students riding a jet ski on the Red Sea during a Tripit senior trip",
  width: 1280,
  height: 2272,
} as const;

export const LEAVING_SOON_TRIPS: readonly LeavingSoonTrip[] = [
  {
    id: "fayoum-desert-escape",
    title: "Fayoum Desert Escape",
    startDate: "2027-03-12",
    endDate: "2027-03-14",
    priceEgp: 14500,
    destination: "Fayoum",
    image: {
      src: "/images/Tripit-Home_04_Fayoum_Crowd_Cropped.jpg",
      alt: "Senior students gathered in Fayoum desert camp",
      width: 1438,
      height: 532,
    },
  },
  {
    id: "sokhna-yacht-weekend",
    title: "Sokhna Yacht Weekend",
    startDate: "2027-04-02",
    endDate: "2027-04-04",
    priceEgp: 11800,
    destination: "Ain Sokhna",
    image: {
      src: "/images/Tripit-Home_07_Trip_Sokhna_Yacht_Jump.jpg",
      alt: "Student jumping off a yacht into clear Ain Sokhna water",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "ras-sudr-seniors",
    title: "Ras Sudr Seniors",
    startDate: "2027-04-23",
    endDate: "2027-04-25",
    priceEgp: 9900,
    destination: "Ras Sudr",
    image: {
      src: "/images/Tripit-Home_08_Trip_RasSudr_Desert_Jeep.jpg",
      alt: "4x4 desert jeep run in Ras Sudr during a senior trip",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "sokhna-sea-days",
    title: "Sokhna Sea Days",
    startDate: "2027-05-07",
    endDate: "2027-05-08",
    priceEgp: 6400,
    destination: "Ain Sokhna",
    image: {
      src: "/images/Tripit-Home_09_Trip_Sokhna_Banana_Boat.jpg",
      alt: "Students riding a banana boat off the Ain Sokhna coast",
      width: 720,
      height: 540,
    },
  },
];

export const WHO_WE_ARE = {
  pills: {
    crowd: {
      src: "/images/Tripit-Home_04_Fayoum_Crowd_Cropped.jpg",
      alt: "Senior class celebrating together in Fayoum",
      width: 1438,
      height: 532,
    },
    jetski: {
      src: "/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg",
      alt: "Jet ski ride in Ain Sokhna",
      width: 1219,
      height: 2160,
    },
  },
  photo: {
    src: "/images/Tripit-Home_02_About_Students_LastFirstDay.jpg",
    alt: "Senior students smiling together wearing class shirts",
    width: 2399,
    height: 1600,
  },
  description:
    "Tripit is the trips side of MK Agency. We run the schedule, the buses, the rooms and the payments, so the class can just go.",
  heroStat: {
    value: SITE_STATS.students,
    label: "students travelled since 2021",
  },
  stats: [
    {
      id: "years",
      value: SITE_STATS.yearsOnTheRoad,
      label: "years on the road",
    },
    { id: "trips", value: SITE_STATS.trips, label: "trips run" },
    { id: "schools", value: SITE_STATS.schools, label: "partner schools" },
  ] satisfies readonly StatMetric[],
} as const;

export const DESTINATIONS: readonly DestinationItem[] = [
  {
    id: "ain-sokhna",
    name: "Ain Sokhna",
    tagline: "Sea days, yachts and jet skis",
    startingPriceEgp: 3100,
    image: {
      src: "/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg",
      alt: "Jet ski speeding across blue water in Ain Sokhna",
      width: 1219,
      height: 2160,
    },
  },
  {
    id: "fayoum",
    name: "Fayoum",
    tagline: "Dunes, a lake and a night camp",
    startingPriceEgp: 14500,
    image: {
      src: "/images/Tripit-Home_06_Destination_Fayoum_Dunes_Aerial.jpg",
      alt: "Aerial view of Fayoum golden sand dunes and lake",
      width: 1215,
      height: 2160,
    },
  },
  {
    id: "ras-sudr",
    name: "Ras Sudr",
    tagline: "A beach resort and a desert run",
    startingPriceEgp: 9900,
    image: {
      src: "/images/Tripit-Home_08_Trip_RasSudr_Desert_Jeep.jpg",
      alt: "Desert safari 4x4 vehicle with students in Ras Sudr",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "galala",
    name: "Galala",
    tagline: "A day on the mountain road",
    startingPriceEgp: 2200,
    image: {
      src: "/images/Tripit-Home_03_Gallery_Galala_Lookout_Group.jpg",
      alt: "Senior class group photo at the Galala mountain lookout",
      width: 1670,
      height: 1253,
    },
  },
];

export const PARTNER_SCHOOLS: readonly string[] = [
  "CES",
  "MES",
  "HAYAH",
  "Manhattan Elite",
  "Akhnaton",
];

export const FOR_SCHOOLS_MEDIA = {
  src: "/images/Tripit-Home_03_Gallery_Galala_Lookout_Group.jpg",
  alt: "Graduating class celebrating together at the Galala mountain lookout",
  width: 1670,
  height: 1253,
} as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    title: "Request",
    description:
      "Tell us the school, the group size and the dates. A trip planner usually replies within 30 minutes.",
  },
  {
    title: "Plan",
    description:
      "You get a quote with the full itinerary, the rooms and the transport. Change what you like.",
  },
  {
    title: "Pay in parts",
    description:
      "Parents pay a deposit and then instalments through Ticket Tribe. Everyone sees every date.",
  },
  {
    title: "Go",
    description: "We run the buses, the rooms and the days. You get the trip.",
  },
];

export const PAST_TRIPS_STATS: readonly StatMetric[] = [
  { id: "photos", value: SITE_STATS.photos, label: "photos" },
  { id: "films", value: SITE_STATS.films, label: "films" },
  { id: "trips", value: SITE_STATS.trips, label: "trips" },
];

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  // Column 1
  {
    id: "gal-sokhna-jetski",
    column: 1,
    kind: "photo",
    badge: "Ain Sokhna",
    aspect: "portrait",
    instagramUrl: "https://www.instagram.com/tripit.eg/reel/DfSMYsFIqzr/",
    image: {
      src: "/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg",
      alt: "Students riding a jet ski in Ain Sokhna",
      width: 1219,
      height: 2160,
    },
  },
  {
    id: "gal-girls-lastfirstday",
    column: 1,
    kind: "photo",
    aspect: "landscape",
    instagramUrl: "https://www.instagram.com/tripit.eg/p/Df8ASR4jL6j/",
    image: {
      src: "/images/Tripit-Home_11_Gallery_Girls_LastFirstDay.jpg",
      alt: "Senior students laughing together on campus",
      width: 1080,
      height: 720,
    },
  },
  {
    id: "gal-fayoum-crowd-1",
    column: 1,
    kind: "photo",
    aspect: "landscape",
    instagramUrl: "https://www.instagram.com/tripit.eg/p/Df23p2KiH9Y/",
    image: {
      src: "/images/Tripit-Home_04_Fayoum_Crowd_Cropped.jpg",
      alt: "Large senior class crowd in Fayoum",
      width: 1438,
      height: 532,
    },
  },

  // Column 2
  {
    id: "gal-galala-group",
    column: 2,
    kind: "photo",
    badge: "Galala",
    aspect: "landscape",
    instagramUrl: "https://www.instagram.com/tripit.eg/p/Df23p2KiH9Y/",
    image: {
      src: "/images/Tripit-Home_03_Gallery_Galala_Lookout_Group.jpg",
      alt: "Class group photo overlooking Galala",
      width: 1670,
      height: 1253,
    },
  },
  {
    id: "gal-film-yacht",
    column: 2,
    kind: "film",
    duration: "Film · 0:38",
    aspect: "portrait",
    instagramUrl: "https://www.instagram.com/tripit.eg/reel/Df438OtIOud/",
    image: {
      src: "/images/Tripit-Home_07_Trip_Sokhna_Yacht_Jump.jpg",
      alt: "Ain Sokhna yacht weekend aftermovie preview",
      width: 720,
      height: 1280,
    },
  },

  // Column 3
  {
    id: "gal-fayoum-mes",
    column: 3,
    kind: "photo",
    badge: "Fayoum",
    aspect: "landscape",
    instagramUrl: "https://www.instagram.com/tripit.eg/p/Df23p2KiH9Y/",
    image: {
      src: "/images/Tripit-Home_04b_Fayoum_Crowd_Original_With_Title.jpg",
      alt: "MES Fayoum 28 senior class photo in the desert",
      width: 1438,
      height: 1080,
    },
  },
  {
    id: "gal-sokhna-banana",
    column: 3,
    kind: "photo",
    aspect: "landscape",
    instagramUrl: "https://www.instagram.com/tripit.eg/p/DgBCESJiNeV/",
    image: {
      src: "/images/Tripit-Home_09_Trip_Sokhna_Banana_Boat.jpg",
      alt: "Banana boat water sports in Ain Sokhna",
      width: 720,
      height: 540,
    },
  },
  {
    id: "gal-film-beach",
    column: 3,
    kind: "film",
    duration: "Film · 0:24",
    aspect: "portrait",
    instagramUrl: "https://www.instagram.com/tripit.eg/reel/De7Rm0Yoyhd/",
    image: {
      src: "/images/Tripit-Home_10_Film_Sokhna_Beach.jpg",
      alt: "Sokhna beach day short film preview",
      width: 640,
      height: 1136,
    },
  },

  // Column 4
  {
    id: "gal-film-rassudr",
    column: 4,
    kind: "film",
    duration: "Film · 0:52",
    aspect: "portrait",
    instagramUrl: "https://www.instagram.com/tripit.eg/reel/Df-CSgiIyK7/",
    image: {
      src: "/images/Tripit-Home_08_Trip_RasSudr_Desert_Jeep.jpg",
      alt: "Ras Sudr desert jeep adventure film preview",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "gal-fayoum-dunes",
    column: 4,
    kind: "photo",
    aspect: "landscape",
    instagramUrl: "https://www.instagram.com/tripit.eg/reel/DgS0kTYoYw_/",
    image: {
      src: "/images/Tripit-Home_06_Destination_Fayoum_Dunes_Aerial.jpg",
      alt: "Aerial dunes shot in Fayoum",
      width: 1215,
      height: 2160,
    },
  },
];

export const AFTER_THE_TRIP_FEATURES: readonly AfterTripFeature[] = [
  {
    id: "photo-album",
    title: "The photo album",
    description:
      "Every moment from the trip, sorted by day and ready to download.",
    meta: "Sorted by day · Full resolution · Shared with parents",
    image: {
      src: "/images/Tripit-Home_04_Fayoum_Crowd_Cropped.jpg",
      alt: "Full-resolution senior trip photo album preview",
      width: 1438,
      height: 532,
    },
  },
  {
    id: "aftermovie",
    title: "The aftermovie",
    description:
      "A short film of your trip, cut by our team, to share and keep.",
    meta: "Cut by our team · Made for sharing · Yours to keep",
    isVideo: true,
    image: {
      src: "/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg",
      alt: "Tripit senior trip aftermovie preview frame",
      width: 1219,
      height: 2160,
    },
  },
];
