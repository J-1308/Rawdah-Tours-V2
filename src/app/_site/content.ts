/**
 * Every word and number on the site lives here; components only lay it out.
 * Filled only from Rawdah's own sources, in Rawdah's own words. Nothing is
 * carried over from The Umrah Company site (see docs/adr/0001).
 *
 * Each value carries a status, and the page marks the ones that aren't yet
 * Rawdah's to publish:
 *
 * - confirmed   — Rawdah said it or published it (V1 site, live Hajj page, posters)
 * - evidenced   — supported by Rawdah's own material but not yet approved for this site
 * - draft       — our wording of a known fact
 * - proposed    — OUR SUGGESTION (a price, plan or service). Tag: Suggested
 * - to confirm  — a fact only Rawdah can give (protection, policies). Tag: To confirm
 * - sample      — illustrative text, never a real person's words. Tag: Sample
 *
 * Sources, cited beside each value:
 *   V1     J-1308/Rawdahtoursw-website (homepage, FAQ, about, terms of April 2026, lib/pricing.ts)
 *   LIVE   rawdahtours.co.uk, the Hajj 2027 page (read 24 Oct 2026)
 *   POSTER Path of Purity II poster and hotel posters (V1 public/images)
 *   PHOTOS Rawdah's trip photographs, supplied by Jibril on 24 Oct 2026
 *
 * Nothing marked proposed, to confirm or sample may reach the live domain.
 */

import { HOME_PATH } from "@/lib/site-mode";
import { getTrip } from "@/lib/trips";
import { slot, slotFilled } from "@/app/_site/slots";

/**
 * Ramadan 1448 with GGC: GGC and Rawdah want little given away for now (Jibril, 31 Oct 2026). While false, the
 * trip shows as "coming soon" everywhere and its page is a teaser with the register form; the full plan (dates,
 * flights, hotels, packages) stays in this file and src/lib/trips.ts. Set to true to reveal it.
 */
export const ramadanReveal = true;

export type Status = "confirmed" | "evidenced" | "draft" | "proposed" | "to confirm" | "sample";

/** A value with its status. */
export type V<T = string> = { value: T; status: Status };
export const v = <T,>(value: T, status: Status): V<T> => ({ value, status });

/* ------------------------------------------------------------------------ */
/* Brand                                                                     */
/* ------------------------------------------------------------------------ */

export const brand = {
  name: "Rawdah Tours",
  legalName: "Rawdah Tours Ltd",
  /** V1 lib/constants.ts and LIVE footer. */
  whatsapp: "447809281429",
  phone: { display: "+44 7809 281429", href: "tel:+447809281429" },
  /** "Book a call" in the forms (Cal.com or Calendly). Hidden until NEXT_PUBLIC_CALL_URL is set in Vercel. */
  callUrl: process.env.NEXT_PUBLIC_CALL_URL ?? "",
  email: "rawdahtours@gmail.com",
  /** POSTER: @rawdahtours. */
  instagram: { handle: "@rawdahtours", href: "https://www.instagram.com/rawdahtours/" },
  /** V1 terms and privacy notice (April 2026). Company number from Rawdah (31 Oct 2026). */
  /** Registered office (Ayuub, 2 Nov 2026). */
  address: "66 Paul Street, London, England, EC2A 4NA",
  companyNumber: v("16527917", "confirmed"),
  /** Rawdah's Umrah trips are ATOL protected. Shown as "ATOL protected" with the number only, the licence holder not
   *  named (the client's wording, 27 Nov 2026). Packages with flights only: ground-only packages have no flight to protect. */
  atol: "5311",
  nusuk: "https://hajj.nusuk.sa/?language=en",
} as const;

/**
 * A WhatsApp chat with a pre-written first message. Every message ends "(from the website)", plus the trip when
 * there is one, so Rawdah can count chats that came from the site (docs/tracking.md).
 */
export const wa = (text: string, trip?: string) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(`${text}\n\n(from the website${trip ? `: ${trip}` : ""})`)}`;

/** WhatsApp openers, in Rawdah's voice. */
export const say = {
  general: "Salaam Rawdah Tours, I’ve got a question.",
  hajj: "Salaam Rawdah Tours, I’d like to register for Hajj 2027.",
  nextUmrah: "Salaam Rawdah Tours, I’d like to hear about the Ramadan trip with GGC.",
  private: "Salaam Rawdah Tours, I’m planning a private Umrah.",
  group: "Salaam Rawdah Tours, I’d like to talk about a trip for our group.",
  pay: "Salaam Rawdah Tours, I’ve got a question about paying for a trip.",
};

/* ------------------------------------------------------------------------ */
/* Navigation and routes                                                     */
/* ------------------------------------------------------------------------ */

export const routes = {
  trips: "/trips",
  hajj: "/trips/hajj-2027",
  nextUmrah: "/trips/ramadan-umrah-2027",
  /** The last trip has no page of its own: it lives in the "Our last trip" section on the home page. */
  lastTrip: `${HOME_PATH}#last-trip`,
  private: "/private-umrah",
  groups: "/groups",
  about: "/about",
  contact: "/about#contact",
  questions: `${HOME_PATH}#questions`,
} as const;

/** Where the "join" panel sits on a trip page, and the register form below it. */
/** `joinDesktop`: on poster trips, the join panel beside the story on desktop; `join` is then the phone copy after the prices. */
export const anchors = { join: "join", joinDesktop: "join-desktop", form: "register-interest" } as const;

export const tripLinks = [
  { label: "Hajj 2027", note: "Registration of interest open", href: routes.hajj },
  ramadanReveal
    ? { label: "Ramadan Umrah 2027", note: "27 Feb – 13 Mar, with GGC", href: routes.nextUmrah }
    : { label: "Ramadan 1448", note: "With GGC, coming soon", href: routes.nextUmrah },
  { label: "Every trip", note: "Hajj, Umrah and private", href: routes.trips },
];

export const nav = [
  { label: "Home", href: HOME_PATH },
  { label: "Hajj 2027", href: routes.hajj },
  { label: "Umrah trips", href: routes.trips, children: tripLinks.slice(1) },
  { label: "Private & family", href: routes.private },
  { label: "Groups & organisations", href: routes.groups },
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
] as const;

/** The sand-gold line above the header. */
/** Hajj 2027 registration: the main "Register interest" buttons across the site. */
export const hajjRegister = `${routes.hajj}#${anchors.form}`;

/** The line above the header: the flagship trip. */
export const strip = ramadanReveal
  ? { text: "Ramadan Umrah 2027 with GGC: 27 February – 13 March, from £1,999", short: "Ramadan Umrah 2027, from £1,999", cta: "See the trip", href: routes.nextUmrah }
  : { text: "Ramadan 1448 with GGC: coming soon", short: "Ramadan 1448: coming soon", cta: "Register interest", href: routes.nextUmrah };

/* ------------------------------------------------------------------------ */
/* Home                                                                      */
/* ------------------------------------------------------------------------ */

export const hero = {
  label: "Guided Umrah and Hajj from the UK",
  /** Jibril's pick (31 Oct 2026). */
  headline: "Your Umrah and Hajj, guided every step of the way.",
  text: v(
    "Certified ustadhs guide every Rawdah trip, and the Rawdah Tours team looks after you from your first message to the flight home.",
    "evidenced",
  ),
  facts: [
    v("Teachers with every group", "evidenced"), // V1 "Students of knowledge throughout"
    ramadanReveal ? v("Ramadan Umrah 2027: 27 Feb – 13 Mar", "confirmed") : v("Ramadan 1448 with GGC: coming soon", "confirmed"), // GGC × Rawdah
    v("Hajj booked through Nusuk", "confirmed"), // LIVE
  ],
  /** The hero photograph, shown whole at its own shape (Jibril, 29 Nov 2026: the old one was "very bad quality" and
      the fade looked "like a power point"; his clean, ungraded copy of the lobby group photo replaces the over-sharpened one everywhere, 29 Nov 2026). */
  photo: { src: "/images/group-photos/group-photos-07.jpg", width: 2400, height: 1600, alt: "The Path of Purity II group with Ustadh Abdulrahman Hassan in the lobby of Address Jabal Omar, Makkah." },
  /** The hero's layered photographs: a tall main photo, one overlapping it, one behind. */
  mosaic: [
    { src: "/images/group-photos/group-photos-07.jpg", alt: "The Path of Purity II group with Ustadh Abdulrahman Hassan in the lobby of Address Jabal Omar, Makkah.", position: "object-[50%_55%]" },
    { src: "/images/group-photos/group-photos-05.jpg", alt: "A Rawdah group on the roof of Masjid an-Nabawi at golden hour, a minaret behind them.", position: "object-[50%_58%]" },
    { src: "/images/group-photos/group-photos-02.jpg", alt: "The group together on the hill at Uhud, mountains behind them.", position: "object-[50%_70%]" },
    { src: "/images/friends/friends-09.jpg", alt: "Two travellers in ihram at night in Makkah, the clock tower lit green behind them.", position: "object-[50%_40%]" },
  ],
};

/** "Where would you like to start?" — one way in for each kind of traveller. */
/** Where would you like to start? Ramadan 2027 first, shown with the poster's art, not a group photo (Jibril, 29 Nov
 * 2026: "Ramadan as the first thing… it should be of the poster art… then Hajj"). The home page's Starts() shows the
 * first as a wide card that leads to the Ramadan page, and the rest as small cards. */
export const starts = [
  { title: ramadanReveal ? "Ramadan 2027" : "Ramadan 1448", text: "The last ten nights in Makkah, then Eid in the blessed lands.", href: routes.nextUmrah, tag: ramadanReveal ? v("27 Feb – 13 Mar 2027", "confirmed") : v("Coming soon", "confirmed"), photo: { src: "/images/brand/ramadan-1448-art-cut.png", position: "object-contain" }, art: { src: "/images/brand/ramadan-1448-art-cut.png", width: 830, height: 622 } },
  { title: "Hajj 2027", text: "Register your interest now. Packages open on Nusuk.", href: routes.hajj, tag: v("Open now", "confirmed"), photo: { src: slot("hajj-arafah"), position: "object-[45%_40%]" } },
  { title: "Private & family", text: "Your own dates, planned with us.", href: routes.private, tag: v("Your dates", "confirmed"), photo: { src: slot("family-madinah"), position: "object-[50%_45%]" } }, // not the Ka‘bah (Jibril, 29 Nov 2026) until Rawdah sends a family photo
  { title: "Groups & organisations", text: "A trip for your organisation or community.", href: routes.groups, tag: v("On request", "confirmed"), photo: { src: "/images/group-photos/group-photos-02.jpg", position: "object-[50%_55%]" } /* a whole Rawdah group (Jibril, 30 Nov 2026) */ },
];

/** The Hajj band: the headline, and the five steps from registering to Hajj. (The talbiyah was removed, Jibril, 1 Nov 2026.) */
export const hajjBand = {
  headline: "Hajj 2027",
  text: v(
    "Register with us and we guide you through the Nusuk application step by step. When the packages are published, we tell you which package to choose from the authorised provider we work with, prepare you for the rites, and stay with the group on the ground.",
    "confirmed",
  ), // LIVE
  steps: [
    { title: "Register your interest", text: "Tell us who’s travelling. It’s free and commits you to nothing.", status: "confirmed" as Status },
    { title: "Packages open on Nusuk", text: "Approved packages and prices are published on the official platform.", status: "confirmed" as Status },
    { title: "Choose and pay on Nusuk", text: "We tell you which package to choose. You book and pay on Nusuk; Rawdah takes no Hajj payments.", status: "confirmed" as Status },
    { title: "Learn before you leave", text: "Preparation sessions on the rites, so you arrive knowing what to do.", status: "confirmed" as Status },
    { title: "Hajj with the group", text: "The Rawdah Tours team is with you on the ground.", status: "confirmed" as Status },
  ],
  photo: { src: "/images/teaching/teaching-06.jpg", alt: "Rawdah travellers listening at a preparation session, the Rawdah Tours logo on the screen.", caption: "A Rawdah preparation session in the UK" },
};

/** V1's "Our Last Trip". */
export const lastTrip = {
  label: "Our last trip",
  name: "Path of Purity II: Summer Edition",
  facts: [
    { k: "Dates", v: "4–15 August 2026" },
    { k: "Madinah", v: "5 nights, Peninsula Worth Hotel" },
    { k: "Makkah", v: "5 nights, Address Jabal Omar" },
    { k: "Flights", v: "Qatar Airways from London Heathrow" },
  ],
  /** Who travelled with this group: on a past trip, guests count as that trip's team (Jibril, 1 Nov 2026). */
  team: [
    { name: "Brother Ayuub Mohamed Musa", role: "Group leader" },
    { name: "Ustadh Issa Uthman", role: "Guide and teacher" },
    { name: "Ustadh Abdulrahman Hassan", role: "Guest sheikh" },
  ],
  status: "confirmed" as Status, // V1 and POSTER
  /** Each photo with its size, so it shows at its own shape (no cropping). Ustadh Abdulrahman Hassan's reminder leads:
   *  the guest sheikh is the point of the section on the Ramadan page (Jibril, 27 Nov 2026). Hotel stars dropped: a hotel
   *  is never called 5-star on the site. */
  photos: [
    { src: "/images/teaching/teaching-01.jpg", caption: "A reminder from Ustadh Abdulrahman Hassan", alt: "Ustadh Abdulrahman Hassan giving the group a reminder outdoors.", position: "object-[50%_30%]", width: 2250, height: 3000 },
    { src: "/images/group-photos/group-photos-05.jpg", caption: "On the roof of Masjid an-Nabawi", alt: "The group on the roof of Masjid an-Nabawi at golden hour, a minaret behind them.", position: "object-[50%_62%]", width: 1350, height: 2400 },
    { src: "/images/past/masjid-al-haram.jpg", caption: "Masjid al-Haram", alt: "A Rawdah group together at Masjid al-Haram.", position: "object-[50%_60%]", width: 1200, height: 1600 },
    { src: "/images/group-photos/group-photos-03.jpg", caption: "In ihram, ready for Umrah", alt: "The group in ihram at night, lit arcades and a minaret behind them.", position: "object-[50%_60%]", width: 3000, height: 2250 },
    { src: "/images/group-photos/group-photos-04.jpg", caption: "Masjid Quba", alt: "The group outside Masjid Quba, its white minarets behind them.", position: "object-[50%_75%]", width: 2400, height: 1600 },
    { src: "/images/candid/candid-02.jpg", caption: "Brothers and sisters together", alt: "Brothers and sisters from the group standing together under the trees.", position: "object-[50%_50%]", width: 3000, height: 2250 },
    { src: "/images/friends/friends-05.jpg", caption: "Umrah complete", alt: "Three travellers in ihram outside Masjid al-Haram at dusk, the minarets lit behind them.", position: "object-[50%_50%]", width: 2400, height: 1800 },
    { src: "/images/bird-park/bird-park-01.jpg", caption: "Between lessons", alt: "A young traveller holding two macaws, a friend beside him.", position: "object-[50%_40%]", width: 2400, height: 1600 },
  ],
};

/** V1's "Why Choose Rawdah", in its own words where it had them. */
export const whyRawdah = {
  headline: "Why choose Rawdah. ~Teachers with every group.~",
  /** A teacher with the group: the line this section makes (Jibril, 30 Nov 2026, moved here from Groups). */
  photo: { src: "/images/teaching/teaching-01.jpg", alt: "Ustadh Abdulrahman Hassan giving the group a reminder outdoors.", caption: "A reminder from Ustadh Abdulrahman Hassan, August 2026" },
  reasons: [
    { title: "Daily talks and reminders", text: "Certified ustadhs are with the group from the first day to the last, with a reminder each day and someone to ask.", status: "evidenced" as Status }, // V1
    { title: "A spiritually richer itinerary", text: "The seerah in Madinah first, then each rite of Umrah explained before you perform it in Makkah.", status: "evidenced" as Status }, // V1
    { title: "A true brotherhood", text: "Past travellers say the company was one of the most moving parts of the trip. Nobody walks it as a stranger.", status: "evidenced" as Status }, // V1
    { title: "The Rawdah Tours team, start to finish", text: "Our team is with you from the first message to the flight home.", status: "confirmed" as Status }, // the team, not one person (Ayuub, 2 Nov 2026)
    { title: "Learning before you leave", text: "Preparation sessions in the UK, so you reach each rite with clarity instead of worry.", status: "evidenced" as Status }, // LIVE, PHOTOS
  ],
};

/** "Rawdah" — the garden in the Prophet's Mosque. Hadith in al-Bukhari and Muslim. */
export const meaning = {
  ar: "روضة",
  title: "Rawdah means garden.",
  text: "In the Prophet’s Mosque in Madinah, the space between his house and his minbar is called al-Rawdah. The Prophet ﷺ described it as a garden from the gardens of Paradise.",
  source: "Reported by al-Bukhari and Muslim.",
};

/**
 * What the price covered on our last Umrah (V1), in four groups. Each new
 * trip confirms its own list.
 */
export const covers = {
  headline: "What the trip cost includes",
  text: "On our last trip one price covered all of this, from Heathrow and back.",
  groups: [
    {
      title: "Before you leave",
      items: [
        { title: "Visa and documents", text: "Your Umrah visa, with the forms explained.", status: "evidenced" as Status },
        { title: "Ihram and a handbook", text: "Given to you before you travel.", status: "evidenced" as Status },
        { title: "Preparation sessions", text: "Learn the rites and meet the group.", status: "evidenced" as Status },
      ],
    },
    {
      title: "Flights and travel",
      items: [
        { title: "Return flights from Heathrow", text: "With Qatar Airways on our last trip.", status: "evidenced" as Status },
        { title: "Airport transfers", text: "Met on arrival, taken to the hotel.", status: "evidenced" as Status },
        { title: "VIP coach to Makkah", text: "The group travels between the cities together.", status: "evidenced" as Status },
      ],
    },
    {
      title: "In the two cities",
      items: [
        { title: "5★ hotels by the Haram", text: "A minute or two from each Haram, with breakfast.", status: "evidenced" as Status },
        { title: "Ziyarah", text: "Quba, Uhud and the sites around Makkah.", status: "evidenced" as Status },
      ],
    },
    {
      title: "Guidance",
      items: [
        { title: "Umrah, step by step", text: "Ihram, tawaf, sa‘i and tahallul, with du‘a at each stage.", status: "evidenced" as Status },
        { title: "Daily lessons", text: "From certified ustadhs, every day.", status: "evidenced" as Status },
        { title: "The Rawdah Tours team", text: "With you the whole way.", status: "confirmed" as Status },
      ],
    },
  ],
};

/** V1's "Accommodation & Travel". */
export const stay = {
  headline: "Accommodation & travel",
  text: "The two hotels from our last trip. Each new trip names its hotels when it’s announced.",
  hotels: [
    { city: "Madinah", name: "Peninsula Worth Hotel", stars: 5, nights: 5, walk: "1–2 min to Masjid an-Nabawi", board: "Breakfast daily", status: "evidenced" as Status },
    { city: "Makkah", name: "Address Jabal Omar", stars: 5, nights: 5, walk: "About 2 min to Masjid al-Haram", board: "Breakfast daily", status: "evidenced" as Status },
  ],
  flights: v("Qatar Airways, return from London Heathrow", "evidenced"),
};

/**
 * Where you'll stay and how you'll travel, for the Umrah trip pages. The hotels
 * and travel are from our last trip (EVIDENCED). Photographs: Rawdah's own where
 * we have them; `slot` marks a frame waiting for the hotel's official photograph
 * (from Rawdah or the hotel's media kit, never copied from another site).
 */
/** `width` and `height`: the photo's own size, so it can show uncropped. */
export type StayPhoto = { src?: string; alt?: string; position?: string; caption?: string; slot?: string; width?: number; height?: number };
export const journeyStay = {
  headline: "Where you’ll stay, and how you’ll travel",
  text: "From our last trip. Each new trip confirms its hotels and travel when it’s announced.",
  hotels: [
    {
      city: "Madinah",
      name: "Peninsula Worth Hotel",
      stars: 5,
      nights: 5,
      walk: "1–2 minutes’ walk to Masjid an-Nabawi",
      text: "A five-star hotel a minute or two from the Prophet’s Mosque, with breakfast each day. Close enough to walk to every prayer.",
      status: "evidenced" as Status,
      photos: [{ slot: "The hotel" }, { slot: "A room" }, { slot: "Breakfast" }, { slot: "The walk to the Haram" }] as StayPhoto[],
    },
    {
      city: "Makkah",
      name: "Address Jabal Omar",
      stars: 5,
      nights: 5,
      walk: "About 2 minutes’ walk to Masjid al-Haram",
      text: "A five-star hotel in the Jabal Omar development beside Masjid al-Haram, with breakfast each day.",
      status: "evidenced" as Status,
      photos: [
        { src: "/images/group-photos/group-photos-07.jpg", alt: "The Path of Purity II group with Ustadh Abdulrahman Hassan in the lobby of Address Jabal Omar.", position: "object-[50%_55%]", caption: "Our group in the lobby, August 2026" },
        { slot: "A room" },
        { slot: "The view" },
        { slot: "Breakfast" },
      ] as StayPhoto[],
    },
  ],
  travel: [
    { title: "Flights", text: "Qatar Airways, return from London Heathrow.", status: "evidenced" as Status },
    { title: "Madinah to Makkah", text: "By VIP coach on our last trip, the group travelling together.", status: "evidenced" as Status },
  ],
  train: {
    title: "The Haramain high-speed train",
    text: "Madinah to Makkah in around two to two and a half hours, at up to 300 km/h. A calm, comfortable way between the two cities, and an option for future trips.",
    status: "proposed" as Status,
    photos: [{ slot: "The Haramain train" }, { slot: "On board" }] as StayPhoto[],
  },
  ziyarah: {
    title: "Ziyarah",
    text: "Visits to the places of the seerah, with the story told where it happened.",
    status: "evidenced" as Status,
    places: [
      { name: "Masjid Quba", city: "Madinah", photo: { src: "/images/group-photos/group-photos-04.jpg", alt: "The group outside Masjid Quba.", position: "object-[50%_75%]" } as StayPhoto },
      { name: "Mount Uhud", city: "Madinah", photo: { src: "/images/group-photos/group-photos-02.jpg", alt: "The group at Uhud, the mountains behind them.", position: "object-[50%_70%]" } as StayPhoto },
      { name: "The sites around Makkah", city: "Makkah", photo: { slot: "Ziyarah in Makkah" } as StayPhoto },
    ],
  },
};

/**
 * Hajj through Nusuk, for the Hajj 2027 page. The structure follows the
 * reference Rawdah sent (Dar al Islam's Nusuk page, read 25 Oct 2026); the
 * wording is ours and none of their facts are used. Nusuk dates are estimates
 * from last year's cycle (Wego, 1 July 2026; Islam Channel, 2023).
 */
/**
 * The Hajj page: how Hajj works on Nusuk, and how Rawdah takes you through it. Wording follows the Nusuk-group site
 * the client pointed us to (2 Nov 2026), adapted to Rawdah: they register you, guide your Nusuk application, and tell
 * you which package to choose from the authorised provider they work with.
 */
export const hajjNusuk = {
  headline: "Hajj is now booked directly through Nusuk",
  text: v(
    "In 2023, the Saudi Ministry of Hajj and Umrah abolished private groups for over 50 countries. Pilgrims from these countries now have to buy a Hajj package within Nusuk. We are a Hajj group operating under the Nusuk system, and we work with one of the authorised Nusuk Hajj providers. The process works as follows.",
    "confirmed",
  ),
  timeline: [
    { when: "Approx. October 2026", title: "Register in Nusuk", text: "Pilgrims create and verify their Nusuk account at hajj.nusuk.sa." },
    { when: "Approx. 10 December 2026", title: "Packages go live", text: "Authorised providers publish their Hajj packages on the Nusuk platform." },
    { when: "Approx. Dec 2026 – Jan 2027", title: "Configure and prepare", text: "Packages are configured, flights selected and wallets topped up ahead of the sale opening." },
    { when: "Approx. 24 January 2027", title: "Sale opens", text: "The booking phase opens and pilgrims purchase their chosen package." },
  ],
  timelineNote: "Please treat these dates as estimates. They are based on last year’s Nusuk timeline with the relevant adjustment for the Hijri dates, and the Ministry may change them.",
  steps: {
    headline: "Register with us & Nusuk",
    text: v("Register with Rawdah Tours before you register on Nusuk. We guide you through the Nusuk registration step by step, check your details before you submit, and make sure you are assigned to our group. Registering with us doesn’t reserve a place or commit you to paying anything.", "confirmed"),
    items: [
      { title: "Register with Rawdah Tours", text: "So that you are allocated as one of our pilgrims and assigned to our group, you need to register all your details with us. You will then be allocated to our group. Please only register if you are a citizen of, or have residency in, the UK.", status: "confirmed" as Status },
      { title: "Register with Nusuk", text: "All Hajj packages must be booked on Nusuk, so you need to create an account and register with Nusuk at hajj.nusuk.sa. This is different to the Nusuk Umrah app and portal.", status: "confirmed" as Status },
      { title: "Select your package and top up your wallet", text: "The packages are expected to launch on Nusuk on or around 1st Rajab 1448 (approximately 10th December 2026). We will tell you which package to register on, and you can top up your wallet and be ready to buy it when the booking phase opens.", status: "confirmed" as Status },
      { title: "Buy your package and prepare for Hajj", text: "Phase 1 of the Hajj bookings is expected to open on or around 15th Sha‘ban 1448 (approximately 24th January 2027). You can then buy your package, book your flights and start preparing for your Hajj with us. These dates are estimates and may change.", status: "confirmed" as Status },
    ],
  },
  needs: {
    headline: "Nusuk registration is not a five-minute form",
    text: v("Every pilgrim must be registered in Nusuk to be able to buy a package. It requires full passport information and photographs that are precisely presented and sized to Nusuk’s specification. Applications must then be verified by the Nusuk system, which can take time. Register with us first, and we will guide you through it step by step.", "confirmed"),
    items: [
      "Your passport, valid well beyond your travel dates",
      "A recent passport-style photo that meets Nusuk’s size and background rules",
      "Your name and details exactly as they appear on your passport",
      "An email address and phone number you check often",
      "The same for anyone travelling with you",
    ],
  },
  group: {
    headline: "Our Hajj 2027 group",
    items: [
      { k: "Dates", v: "Not published yet. Nusuk publishes them with the packages.", s: "evidenced" as Status },
      { k: "Package", v: "From the authorised provider we work with. We tell you which one to choose.", s: "confirmed" as Status },
      { k: "Prices", v: "Set by the provider on Nusuk. You pay Nusuk, not Rawdah.", s: "confirmed" as Status },
      { k: "Registering with us", v: "Doesn’t reserve a place or create any payment", s: "evidenced" as Status },
    ],
  },
  updates: {
    title: "Hajj 2027 updates",
    text: "When Nusuk opens, when packages go live, and our preparation sessions: we’ll keep you posted on the channels you choose.",
    status: "evidenced" as Status,
  },
  closing: {
    title: "Register for Hajj 2027",
    text: "Register with us now so that when the packages open on Nusuk, you are ready, verified and part of our group.",
  },
};

/**
 * Paying for your place, as a timeline with a worked example. V1 terms
 * (October 2026): £299 non-refundable deposit, balance cleared 40 days before departure.
 * The number of instalments is our suggestion.
 */
export const paying = {
  headline: "Paying for your place",
  text: "A deposit holds your place. The rest is spread out, and it’s all paid before you fly.",
  example: ramadanReveal ? { room: "Quad with flights, Ramadan Umrah 2027", price: 1999, deposit: 399, instalments: 3, payments: [600, 500, 500] as number[] | undefined } : { room: "Quad room, our last trip", price: 1799, deposit: 500, instalments: 3, payments: undefined as number[] | undefined },
  stages: [
    { when: "On booking", what: "A deposit", note: "Non-refundable, by bank transfer.", status: "confirmed" as Status },
    { when: "Then", what: "Set payments", note: "On dates we give you when you book.", status: "confirmed" as Status },
    { when: "Before you fly", what: "Paid in full", note: "Everything settled before departure.", status: "confirmed" as Status },
    { when: "Departure", what: "Fly together", note: "The Rawdah Tours team meets the group.", status: "confirmed" as Status }, // Jibril, 29 Nov 2026
  ],
  sharing: v("Travelling alone? You share a room with travellers of the same gender.", "confirmed"),
};

/**
 * Who you'd share a room with: the join panel and the booking form use this one list, so they always match.
 * The note repeats the confirmed rule above, so "Anyone in the group" never reads as mixed rooms.
 */
export const roomSharing = {
  options: ["Anyone in the group", "Brothers only", "Sisters only", "My family"],
  note: "Rooms are shared with travellers of the same gender.",
};

/** Teachers: only facts Rawdah has published. Bios to be read by the client before launch. */
export const teachers = [
  {
    /** A guest sheikh, not part of the Rawdah team (Jibril, 1 Nov 2026). Hidden for now; he'll come back later (Ayuub, 2 Nov 2026). */
    hidden: true,
    name: "Ustadh Abu Abdulaziz Ahmed",
    role: "Guest sheikh, Hajj guide for Hajj 2027",
    does: "Guest sheikh · guides the Hajj group",
    guest: true,
    /** LIVE team profile. */
    bio: v("A graduate of King Saud University and a student of Shaykh Dr. Sa‘d al-Shithri.", "confirmed"),
    photo: { src: "/images/portraits/abu-abdulaziz-ahmed.jpg", alt: "Ustadh Abu Abdulaziz Ahmed", position: "object-[50%_15%]" },
  },
  {
    /** Rawdah team (Jibril, 1 Nov 2026: the team is Issa and Ayuub). */
    name: "Ustadh Issa Uthman",
    role: "Co-founder; guide and teacher",
    does: "Co-founder · guides and teaches",
    guest: false,
    /** Fuller bios (2 Nov 2026): only facts from V1 and Rawdah; more to come from Ayuub and Issa. */
    bio: v("Co-founder of Rawdah Tours. Close to ten years of full-time study at the Islamic University of Madinah, and a guide and teacher on our trips.", "evidenced"),
    short: "Ustadh Issa",
    more: [
      "Ustadh Issa began seeking knowledge in his early teens at his local masjid, studying the foundational Islamic sciences under local teachers.",
      "At eighteen he was accepted into the Islamic University of Madinah, where he spent close to ten years in full-time study and completed the requirements for a bachelor’s degree.",
      "He co-founded Rawdah Tours with Brother Ayuub. On our trips he guides and teaches, explaining each rite of Umrah before you perform it. He guided and taught our August 2026 group in Madinah and Makkah.",
    ],
    photo: { src: "/images/portraits/issa-uthman.jpg", alt: "Ustadh Issa Uthman", position: "object-[40%_25%]", width: 1719, height: 1679 },
  },
  {
    /** The special guest sheikh on Ramadan Umrah 2027 (Jibril and the GGC × Rawdah poster, 19 Nov 2026). With the guest
        sheikhs site-wide, beside Ustadh Abdulrahman Hassan (Jibril, 29 Nov 2026: "we should have yahya rabi in there and
        also in guest sheikhs"). Spelt as on the poster; the bio is the Ramadan page's confirmed one. */
    name: "Sheikh Yahya Raaby",
    role: "Special guest sheikh, Ramadan Umrah 2027",
    does: "Special guest sheikh · Ramadan 2027",
    guest: true,
    bio: v("A Qur’an reciter known for his calm, moving recitation. Sheikh Yahya teaches Arabic and the Islamic sciences at Badr Academy, and gives lectures and Friday khutbahs across the UK and abroad.", "confirmed"),
    photo: { src: "/images/portraits/yahya-raaby.jpg", alt: "Sheikh Yahya Raaby", position: "object-[50%_30%]" },
  },
  {
    /** A guest sheikh, not part of the Rawdah team (Jibril, 31 Oct 2026; V1 badge "Special Guest"). */
    name: "Ustadh Abdulrahman Hassan",
    role: "Guest sheikh, Path of Purity II",
    does: "Guest sheikh",
    guest: true,
    /** From his academy's site (rahmaniyyah.com: weekly live teaching, foundational books, Arabic, the classical
        sciences) and AMAU Academy's "The Life & Journey of Ustadh Abdulrahman Hassan" (raised in the UK, studied in
        Somalia and Egypt). Jibril asked for it, 30 Nov 2026. */
    bio: v("Raised in the UK, Ustadh Abdulrahman travelled to Somalia and Egypt to seek knowledge. He teaches at his academy, Al-Madrasatu Ar-Raḥmāniyyah, taking students through the foundational texts, Arabic and the classical Islamic sciences.", "confirmed"),
    photo: { src: "/images/portraits/abdulrahman-hassan.jpg", alt: "Ustadh Abdulrahman Hassan", position: "object-[40%_30%]" },
  },
];

/** The group leader. V1 about page and LIVE team profile. */
export const leader = {
  name: "Brother Ayuub Mohamed Musa",
  /** Co-founder with Ustadh Issa; not presented as everyone's first contact (Ayuub, 2 Nov 2026). */
  role: "Co-founder",
  does: "Co-founder",
  line: "Co-founder of Rawdah Tours. Over ten years as an active member of the West London community and his local masjid.",
  /** No "da‘wah"; West London and his masjid (Jibril, 5 Nov 2026). */
  bio: v("Over ten years as an active member of the West London community and his local masjid.", "confirmed"),
  /** "More about": from V1's guide profile (Rawdah's own words), lightly edited. */
  short: "Brother Ayuub",
  more: [
    "Brother Ayuub co-founded Rawdah Tours with Ustadh Issa. For over ten years he has been an active member of the West London community and his local masjid, giving his time to serving others, nurturing faith and supporting people’s spiritual growth.",
    "Alongside this, he is pursuing Islamic studies, continuing to deepen his knowledge and understanding of the deen.",
    "On a trip he runs things on the ground with the rest of the Rawdah team, so the group is looked after and you and your family can give your time to worship.",
  ],
  photo: { src: "/images/portraits/ayuub-mohamed-musa.jpg", alt: "Brother Ayuub Mohamed Musa, co-founder of Rawdah Tours", width: 640, height: 800 },
};

/**
 * The trust box beside each trip (brief step 6; Audley's "years trading, rating, then two buttons"). The people
 * on the trip show from the start. Numbers show only once Rawdah confirms them (questionnaire: years running,
 * pilgrims taken, review rating and count): add them to `stats`, e.g. { value: "4", label: "years of trips" }.
 * Never estimate them. `show: false` hides the whole box.
 */
export const trust = {
  show: true,
  title: "Travelling with Rawdah",
  stats: [] as { value: string; label: string }[],
  people: "With you on this trip",
};

export const people = {
  headline: "The people who will walk with you. ~Certified ustadhs and the Rawdah team.~", // V1; tail from the hero copy
  text: "Rawdah Tours was founded by Brother Ayuub and Ustadh Issa. Every trip is guided by certified ustadhs and looked after by the Rawdah Tours team.",
  /** The team behind them, in one line (confirmed by Jibril, 30 Nov 2026). */
  team: v("Behind them, the Rawdah team: from your first message to the airport, and on the ground in Madinah and Makkah.", "confirmed"),
};

/** Groups band on the home page. */
export const groupsBand = {
  headline: "A trip for your organisation or community",
  text: v("Masjids, societies, charities and workplaces. Your people, your reasons for going: we plan the trip around your group, handle every booking, and travel with you.", "draft"),
  who: ["Masjids", "Islamic societies", "Charities", "Schools and madrasahs", "Workplaces", "Community groups"],
  // A whole Rawdah group until a UK masjid photo is dropped into the groups-masjid slot.
  photo: slotFilled("groups-masjid")
    ? { src: slot("groups-masjid"), alt: "A community gathered for a talk in a UK masjid.", position: "object-[50%_50%]" }
    : { src: "/images/group-photos/group-photos-02.jpg", alt: "A Rawdah group together on the hill at Uhud, mountains behind them.", position: "object-[50%_70%]" },
};

/** Private band on the home page. */
export const privateBand = {
  photo: { src: slot("family-madinah"), alt: "Pilgrims walking beneath the umbrellas of Masjid an-Nabawi." },
  headline: "Private Umrah, planned around you",
  text: v("For families, couples and friends who can’t make a group date. Tell us what you need and we’ll plan it with you.", "draft"),
  points: [
    v("Any week of the year", "confirmed"),
    v("Any five-star hotel by the Haramain, or affordable hotels for less", "confirmed"),
    v("Visa processing and ground transport", "confirmed"),
  ],
};

/**
 * Reviews from V1's homepage. Rawdah published them, but we have no record
 * of who wrote them or their permission: confirm each before launch.
 */
export const reviews = {
  headline: "What travellers said",
  note: "From Rawdah’s previous website. Each needs confirming as a real traveller’s words, with permission, before launch.",
  items: [
    {
      quote: "I didn’t expect to feel so looked after. From the moment we landed in Madinah to our last night in Makkah, there was always someone guiding us. It didn’t feel like a tour. It felt like a family.",
      who: "Brother Abdullah",
      status: "to confirm" as Status,
    },
    {
      quote: "The knowledge sessions were what set this apart for me. I came back not just having performed Umrah, but actually understanding it.",
      who: "Brother Yusuf",
      status: "to confirm" as Status,
    },
    {
      quote: "Being with a group of brothers who all shared the same intention changed everything. The community feel was real.",
      who: "Brother Hamza",
      status: "to confirm" as Status,
    },
  ],
};

/** V1's "Common Questions", in V1's own wording where it had one, plus the LIVE Hajj questions. */
export type Faq = { q: string; a: string; status: Status; topic: "umrah" | "hajj" | "paying" };

export const faqTopics: { id: Faq["topic"]; title: string }[] = [
  { id: "umrah", title: "Umrah trips" },
  { id: "hajj", title: "Hajj 2027" },
  { id: "paying", title: "Booking and paying" },
];

export const faqs: Faq[] = [
  { topic: "umrah", q: "Who is this trip for?", a: "Any Muslim who wants to perform Umrah in a guided, spiritually rich setting, whether it’s your first time or you’ve been before. Trips are open to individuals and families.", status: "confirmed" },
  { topic: "umrah", q: "What is included in the trip cost?", a: "On our last trip: return flights from Heathrow, five-star hotels in Madinah and Makkah with breakfast, your visa, transfers and the coach between the cities, ziyarah in both cities, ihram and a handbook, and daily lessons. Each trip confirms its own list.", status: "evidenced" },
  { topic: "umrah", q: "What is the trip itinerary like?", a: "Our last trip began with five nights in Madinah near the Prophet’s Mosque, then the group travelled together to Makkah for five nights and Umrah, guided step by step. Ziyarah and lessons run throughout.", status: "evidenced" },
  { topic: "umrah", q: "What are the arrangements if I wish to come alone?", a: "You share a room with travellers of the same gender, and you’re part of the group from the first day.", status: "confirmed" },
  { topic: "umrah", q: "Are your trips suitable for families with children?", a: "Yes. Families are welcome and we arrange suitable rooms. Message us with the number of travellers and we’ll plan it with you.", status: "confirmed" },
  { topic: "umrah", q: "What about meal arrangements?", a: "Breakfast is included daily at both hotels. For other meals the group eats together where possible, and your guides will point you to good places nearby.", status: "confirmed" },
  { topic: "umrah", q: "What happens if there is an emergency during the trip?", a: "Your guides and the Rawdah Tours team are with you throughout and will coordinate any support you need. We strongly recommend travel insurance that covers medical emergencies and repatriation.", status: "confirmed" },
  { topic: "hajj", q: "Is registering interest in Hajj a booking?", a: "No. It tells us you’re interested so we can contact you. It doesn’t reserve a place or commit you to anything.", status: "confirmed" },
  { topic: "hajj", q: "How do Hajj bookings and payments work?", a: "You choose, book and pay for your Hajj package directly on Nusuk, the official Saudi Hajj platform. Rawdah Tours does not take payment for Hajj packages.", status: "confirmed" },
  { topic: "hajj", q: "Are the Hajj 2027 dates confirmed?", a: "Not yet. The dates and length of the trip are published with the approved packages on Nusuk.", status: "confirmed" },
  { topic: "hajj", q: "How does Rawdah help with Hajj?", a: "We register you with our group, guide you through the Nusuk application step by step, and tell you which package to choose from the authorised provider we work with. We prepare you before departure, and our team is on the ground with you throughout.", status: "confirmed" },
  { topic: "paying", q: "How do I pay for the trip?", a: "A non-refundable deposit holds your place. Book on WhatsApp and pay by bank transfer; we send you the details. The rest is paid on set dates we give you when you book, all before you fly.", status: "confirmed" },
  { topic: "paying", q: "What is your cancellation policy?", a: "Deposits are non-refundable. 60 days or more before departure, everything you’ve paid beyond the deposit is refunded; 40 to 59 days, half of it, and you can change the guest’s name free of charge; under 40 days, no refund, though a name change may be possible for a fee. Find a replacement before the 40-day mark and nothing is lost.", status: "confirmed" },
  { topic: "paying", q: "Do I need a visa to travel with you?", a: "Most travellers need a visa for Saudi Arabia. We arrange it and guide you through it, but approval is at the discretion of the authorities.", status: "confirmed" },
];

export const closing = {
  headline: "Make the intention. We’ll plan the journey.",
  text: "Register for Hajj 2027 or the Ramadan Umrah, or just send us a message. Registering is free and commits you to nothing.",
};

/* ------------------------------------------------------------------------ */
/* Trips                                                                     */
/* ------------------------------------------------------------------------ */

export type Room = {
  type: string;
  sharing: number;
  price: number;
  /** For a package: a short line under the name in the join panel, e.g. "Flights, 4 sharing". */
  sub?: string;
  /** For a package: what it covers. */
  note?: string;
  /** False for ground only (own flights). */
  flights?: boolean;
  /** Payment timetable per person, deposit first (from src/lib/trips.ts). */
  schedule?: { due: string; amount: number }[];
};

/**
 * A trip with its plan settled (dates, flights, hotels, packages): drawn on the
 * trip page as a timeline, flight and hotel cards, and packages with their
 * payment timetable. Styled after Rawdah's own itinerary for the trip.
 */
export type TripPlan = {
  /** The line across the top: fly, the cities, fly. Nights set the widths. */
  timeline: { label: string; sub: string; nights?: number }[];
  /** A note under the line, between two segments (index of the segment it follows). */
  marker?: { after: number; text: string };
  flights: { dir: "Outbound" | "Return"; date: string; airline: string; route: string; code: string; rows: { k: string; v: string }[]; note?: string; /** The night is spent flying (counts as a night away). */ overnight?: boolean }[];
  /** `walk`: how far from the Haram; `about`: two sentences; `features`: short chips. From the hotels' own listings. */
  hotels: { city: string; nights: number; name: string; /** Not shown on poster trips. */ stars?: number; slot: string; /** `size`: the first (slot) photo's width and height, so it shows uncropped. */ size?: [number, number]; more?: { src: string; alt: string; width?: number; height?: number }[]; walk?: { text: string; by: "foot" | "shuttle" }; about?: string; features?: string[]; rows: { k: string; v: string }[]; note?: string }[];
  notes: { tone: "moon" | "alert"; text: string }[];
  includes: V[];
  /** One line under the list, e.g. what the ground-only package leaves out. */
  includesNote?: string;
  /** The poster's icon row of what's included (poster trips). */
  perksAlso?: V[];
  perks?: { icon: "visa" | "harams" | "seminar" | "bags" | "bus" | "ziyarah" | "plane" | "train"; big: string; small: string }[];
  /**
   * Poster trips: what's included as photo cards (after The Sunnah Experience's photo-led blocks, Jibril 19 Nov 2026).
   * `photo` is Rawdah's own or the hotel's; `slot` names the photo Jibril will source, shown as "Photo to come".
   */
  cards?: { icon: string; big: string; small: string; line: string }[];
  /** Poster trips: the poster's two photos over what's included (Saudia, the Haramain train), with their labels. */
  showcase?: { src: string; alt: string; label: string; width: number; height: number }[];
  places?: V;
  status: Status;
};
export type Leg = { place: string; nights?: number };
export type Day = { day: string; title: string; text: string };

/** A line of Qur’an or hadith on the page: the Arabic, its meaning in English, and where it is from. */
export type Verse = { ar: string; text: string; source: string };

export type Journey = {
  slug: string;
  kind: "umrah" | "hajj";
  name: string;
  tagline: string;
  /** open: takes deposits; interest: register interest; past: completed. */
  state: "open" | "interest" | "past";
  stateStatus: Status;
  /** An offer that has ended, shown crossed out beside the prices (Ramadan's early bird). */
  /** An offer that has ended on one package (Ramadan's early bird, quad with flights), crossed out beside its price. */
  endedOffer?: { label: string; room: string; price: number };
  /** Titles in the GGC poster lettering (Ramadan Umrah 2027). */
  posterType?: boolean;
  /** Poster trips: the about block as a photo, a short title and two sentences (less to read, 19 Nov 2026). */
  about?: { title: string; text: string };
  /** Poster trips: one short line under the title in the hero. */
  heroLine?: string;
  /** The team row as on the poster (ref = the person's full name in the team data). */
  /** `cut`: the portrait cut out of its background, for the poster hero (public/images/portraits/cut). */
  posterTeam?: { label: string; name: string; note?: string; ref: string; cut?: { src: string; width: number; height: number } }[];
  /** Poster trips: a short line under the price in the hero (real facts only: places, deposit). */
  heroNote?: string;
  /** This trip's own questions, shown before the general ones. */
  faqs?: { q: string; a: string; status: Status }[];
  /** Rawdah's own photos from earlier trips, shown on the trip page as proof (not this trip's photos). */
  groups?: { src: string; alt: string }[];
  /** Short lines beside the closing form: how booking works. */
  closing?: string[];
  /** How booking works, in numbered steps beside the closing form (replaces `closing`). */
  steps?: { title: string; text: string }[];
  /** Who the trip suits, under the trip's two sentences. */
  forWho?: { title: string; text: string }[];
  /** Why Rawdah: the name's meaning, a photo and short reasons (from the About page, Rawdah's own words). */
  why?: { label: string; title: string; ar: string; text: string; source: string; photo: { src: string; alt: string; caption?: string }; reasons: { title: string; text: string }[] };
  /** Poster trips: the special guest's own panel, above the hosts. `toCome` shows until Rawdah sends the bio. */
  guestFeature?: {
    kicker: string;
    line: string;
    bio?: string;
    cta: string;
    portrait?: { src: string; width: number; height: number; position?: string };
    /** How he is with the group: a heading and three short points. */
    ways?: { title: string; items: { title: string; text: string }[] };
  };
  /** Poster trips: the heading over the hosts' cards. */
  hostsTitle?: string;
  /** Poster trips: the special guest stands in front of the poster in the hero (two versions, Jibril 20 Nov 2026). */
  heroGuest?: boolean;
  /** The link preview (1200 × 630): the hero as the page shows it (Jibril, 20 Nov 2026: "when you share the link I want
   * the preview to reflect this page"). Remake it when the hero's prices or dates change. */
  shareImage?: { src: string; width: number; height: number; alt: string };
  /**
   * Poster trips: the package as its own section, right after the hero (Jibril, 20 Nov 2026: "not a pop up but an
   * actual website section"). Two to compare: "day", a lighter section before the night; "night", the night itself
   * opens with it.
   */
  pack?: { at: "day" | "night"; label: string; title: string; photo?: { src: string; width: number; height: number; alt: string; caption: string } };
  /**
   * The journey's highlights, numbered, in the order you live them (Jibril, 20 Nov 2026: "the highlights… similar to
   * The Umrah Company… take from our journey part, the nights section and some parts from the package"). Facts only.
   */
  storyPoints?: { title: string; text: string }[];
  /** One line under "Your hosts" (poster trips). */
  hostsIntro?: string;
  /* The garden (Jibril, 20 Nov 2026; docs/adr/0006-the-garden.md): the page in the order you'd live the trip. */
  /** Before the nights: the route, the flight out and the Makkah hotel. */
  gettingThere?: { label: string; title: string; intro: string };
  /** After the nights: daybreak and Eid. */
  eid?: { label: string; title: string; text: string };
  /** The garden chapter: Madinah, with its moments (facts from the plan). */
  madinah?: {
    label: string;
    title: string;
    intro: string;
    moments?: { title: string; text: string }[];
    /** A real photo from Rawdah's own trips, shown at its own shape beside the moments. */
    photo?: { src: string; width: number; height: number; alt: string; caption: string };
  };
  /** Where you'll stay: both hotels, high in the page. */
  stay?: { label: string; title: string; intro: string };
  /** The overnight flight, as a scene that plays as you scroll: from and to, with times. */
  flightScene?: { from: string; fromWhen: string; to: string; toWhen: string };
  /** The last words on the page. */
  closeVerse?: { text: string; source: string; ar?: string };
  /** Words of the deen at the story's turns (Arabic, its meaning, its source): checked against the sources named. */
  verses?: { open?: Verse; nights?: Verse; eid?: Verse };
  /** Ramadan in the Haram: what the nights hold (worship, not a Rawdah service). `slot` = the photo Jibril will source. */
  nights?: { label: string; title: string; intro: string; items: { title: string; text: string }[] };
  /** Rawdah's earlier trips: poster cards and a photo gallery (proof, after The Umrah Company's past journeys). */
  /** Show the home page's "Our last trip" section (lastTrip: facts, the team, the photos) instead of pastTrips. */
  lastTrip?: boolean;
  pastTrips?: {
    title: string;
    trips: { name: string; dates: string; line: string; href?: string; poster?: { src: string; alt: string; width: number; height: number } }[];
    /** One wide photo of the trip's group: the old home hero's photo (Jibril, 19 Nov 2026). */
    lead?: { src: string; alt: string; caption: string; position?: string };
    photos: StayPhoto[];
  };
  /** A band at the foot of the page for the other campaign (Ramadan → Hajj 2027). */
  otherTrip?: { label: string; title: string; text: string; cta: string; href: string };
  /** Overrides the usual state label, e.g. "Coming soon" on the Ramadan teaser. */
  stateText?: string;
  dates: V;
  route: V<Leg[]>;
  openTo: V;
  teacher: V;
  rooms?: V<Room[]>;
  landOnly?: V<number>;
  deposit?: V<number>;
  /** Instalments after the deposit (shown only when known). */
  months?: V<number>;
  flights?: V;
  hotels?: { madinah?: V; makkah?: V };
  /** Matches a trip in src/lib/trips.ts, whose server-side prices the card checkout uses. */
  bookingSlug?: string;
  /** Joint trips: the partner, shown with the name ("GGC × Rawdah Tours"), and its logo. */
  partner?: string;
  /** Show the "coming soon" poster in place of the photograph (Ramadan 1448 while it's kept back). */
  poster?: boolean;
  partnerLogo?: { src: string; width: number; height: number; alt: string };
  plan?: TripPlan;
  intro: string;
  introStatus: Status;
  highlights: V[];
  itinerary?: V<Day[]>;
  confirmed?: { title: string; text: string }[];
  pending?: { title: string; text: string }[];
  /** Short line in place of a price (Hajj). */
  priceNote?: V;
  photo: { src: string; width: number; height: number; alt: string; position?: string };
  /** The trip card's photo, when it should differ from the trip page's (Jibril, 1 Nov 2026: Hajj). */
  cardPhoto?: { src: string; position?: string };
  /** Two more photographs for the trip page's mosaic. */
  more: { src: string; alt: string; position?: string }[];
  waText: string;
};

export const stateLabel: Record<Journey["state"], string> = {
  open: "Booking open",
  interest: "Registration open",
  past: "Completed",
};

/** Rooms for a trip that books online come from the server's single price list. */
function endedFromTrips(slug: string) {
  const t = getTrip(slug);
  const o = t?.pricing?.endedOffer;
  const room = t?.pricing?.rooms.find((r) => r.id === o?.roomId);
  return o && room ? { label: o.label, room: room.label.replace(" room", ""), price: o.pricePence / 100 } : undefined;
}

function roomsFromTrips(slug: string): Room[] {
  const t = getTrip(slug);
  return (t?.pricing?.rooms ?? []).map((r) => ({
    type: r.label.replace(" room", ""),
    sharing: r.occupancy,
    price: r.pricePence / 100,
    ...(r.note ? { note: r.note, sub: r.flights === false ? "Own flights" : `Flights, ${r.occupancy} sharing`, flights: r.flights !== false } : {}),
    ...(r.schedule ? { schedule: r.schedule.map((s) => ({ due: s.due, amount: s.pence / 100 })) } : {}),
  }));
}

/** Ramadan 1448 as shown while GGC and Rawdah keep the details back (see ramadanReveal). */
const ramadanTeaser: Journey = {
  slug: "ramadan-umrah-2027",
  kind: "umrah",
  name: "Ramadan 1448",
  partner: "GGC × Rawdah Tours",
  poster: true,
  partnerLogo: { src: "/images/brand/partners/ggc.png", width: 300, height: 100, alt: "Global Guidance Center (GGC)" },
  tagline: "A Ramadan Umrah with GGC. Coming soon.",
  state: "interest",
  stateStatus: "confirmed",
  stateText: "Coming soon",
  dates: v("Coming soon", "confirmed"),
  route: v([{ place: "Makkah" }, { place: "Madinah" }], "confirmed"),
  openTo: v("Brothers, sisters and families", "confirmed"),
  teacher: v("Announced soon", "confirmed"),
  priceNote: v("Announced with the trip", "confirmed"),
  intro: "",
  introStatus: "draft",
  highlights: [],
  photo: { src: slot("ramadan-quran"), width: 2400, height: 1600, alt: "A Qur’an and a tasbih on a prayer rug.", position: "object-[50%_50%]" },
  more: [],
  waText: say.nextUmrah,
};

/** The full trip, from Rawdah's itinerary. Shown once ramadanReveal is true. */
export const ramadanFull: Journey = {
    /**
     * The next flagship trip. Source: Rawdah's "GGC × Rawdah Tours Umrah 2027" itinerary and pricing (PDF, 31 Oct
     * 2026). Prices and the payment timetable come from src/lib/trips.ts. The PDF's internal notes (seminar,
     * speaker, Eid presents, videography) are not for publication and stay off the site.
     */
    slug: "ramadan-umrah-2027",
    kind: "umrah",
    name: "Ramadan Umrah 2027",
    posterType: true,
    heroLine: "The last ten nights in Makkah, then Eid and four nights in Madinah.",
    about: {
      title: "Ramadan in *Makkah*, Eid in *Madinah*",
      text: "Fly from Heathrow on 27 February, straight to Makkah for the last ten nights of Ramadan. Then Eid in the blessed lands and four nights in Madinah, home on 13 March.",
    },
    /** The team as on the poster: role in capitals over the name (19 Nov 2026). */
    posterTeam: [
      { label: "Sheikh", name: "Yahya Raaby", note: "Special guest", ref: "Sheikh Yahya Raaby", cut: { src: "/images/portraits/cut/yahya-raaby.png", width: 800, height: 1000 } },
      { label: "Guided by", name: "Ayuub Musa", ref: "Brother Ayuub Mohamed Musa" },
      { label: "Ustadh", name: "Issa Uthman", ref: "Ustadh Issa Uthman" },
    ],
    /* Selling pass (Jibril, 19 Nov 2026): the format of the best trip pages, in Rawdah's own facts and photos. */
    /* "5-star package" is Rawdah's wording for the package, never a hotel rating (Jibril, 19 Nov 2026). */
    heroNote: "5-star package · brothers, sisters and families",
    faqs: [
      { q: "Are meals included?", a: "Breakfast each day in Madinah is the only meal included. The Makkah hotel is room only, with no suhoor.", status: "confirmed" },
      { q: "Is ihram provided?", a: "No. Please bring your own.", status: "confirmed" },
      { q: "What does ground only cover?", a: "The hotels and ground transport. You book your own flights.", status: "confirmed" },
      // Replaces the general answer, which says the dates are set when you book (they're fixed for this trip).
      /* "Where will we spend Eid?", "How many places?" and "How do I pay?" came out: the page answers them (20 Nov 2026). */
    ],
    groups: [
      { src: "/images/group-photos/group-photos-03.jpg", alt: "A Rawdah group in ihram at night, lit arcades and a minaret behind them." },
      { src: "/images/friends/friends-05.jpg", alt: "Three travellers in ihram outside Masjid al-Haram at dusk." },
      { src: "/images/friends/friends-09.jpg", alt: "Two travellers in ihram at night in Makkah, the clock tower lit green behind them." },
    ],
    guestFeature: {
      kicker: "Special guest · Ramadan 1448",
      line: "Our special guest sheikh for Ramadan 1448, travelling with the group.",
      /* Public facts only (FOSIS speaker page; Badr Academy; his recitations on Muslim Central), 19 Nov 2026. Rawdah to
         confirm with him. No personal details. */
      portrait: { src: "/images/portraits/yahya-raaby-full.jpg", width: 1190, height: 2048, position: "object-[50%_14%]" },
      /* Jibril, 20 Nov 2026: "how he will teach and help and how it's gonna be intimate and help u every step of the
         way". Kept at that level, with the page's facts (three teachers with the group; no number of places, Jibril
         20 Nov 2026). Rawdah to
         confirm any session times or formats before they are named. */
      ways: {
        title: "With you *every step* of the way",
        items: [
          { title: "He teaches as you go", text: "Reminders and lessons through the trip, from the rites of Umrah to the meaning of the last ten nights." },
          { title: "He’s there to help", text: "With the group in Makkah and Madinah, to guide you through your Umrah and answer your questions." },
          { title: "Close, not a crowd", text: "Sheikh Yahya, Brother Ayuub and Ustadh Issa are beside you the whole way, so no one is lost in the crowd." },
        ],
      },
      bio: "A Qur’an reciter known for his calm, moving recitation, Sheikh Yahya teaches Arabic and the Islamic sciences at Badr Academy, and gives lectures and Friday khutbahs across the UK and abroad.",
      cta: "Travel with Sheikh Yahya",
    },
    hostsTitle: "Your hosts",
    heroGuest: true,
    /* The hero captured at 1200 × 630, with the logo and without the button (20 Nov 2026). Prices and dates are in it:
       remake it if they change (docs/content-inventory.md). */
    shareImage: {
      src: "/images/share/ramadan-1448-share.jpg",
      width: 1200,
      height: 630,
      alt: "Rawdah Tours: Ramadan 1448, the last 10 nights, Sat 27 February to Sat 13 March 2027, with GGC and Sheikh Yahya Raaby; from £1,999 with flights, £1,299 ground only.",
    },
    /* Facts from the plan; the title after the poster's "Last 10 days". Gilt words in asterisks (shell.tsx gild). */
    /* The journey: the package, the nights and our journey in one section, the old home hero's group photo at its top
       (Jibril, 20 Nov 2026). */
    pack: {
      at: "day",
      label: "The journey",
      title: "Fourteen nights, *the last ten in Makkah*",
      photo: {
        src: "/images/group-photos/group-photos-07.jpg",
        width: 2400,
        height: 1600,
        alt: "The Path of Purity II group with Ustadh Abdulrahman Hassan in the lobby of Address Jabal Omar, Makkah.",
        caption: "Our last group in Makkah, August 2026",
      },
    },
    /* From the plan, the nights and the FAQs (20 Nov 2026). */
    storyPoints: [
      { title: "Fly with Saudia from Heathrow", text: "An overnight flight on Saturday 27 February, straight to Makkah on arrival." },
      { title: "Ten nights in Makkah", text: "For the last ten nights of Ramadan, at Novotel Thakher City, with its shuttle to the Haram." },
      { title: "Taraweeh in the Haram", text: "Each night after Isha, behind the imams of Masjid al-Haram." },
      { title: "Qiyam and Laylat al-Qadr", text: "The night prayer of the last ten, seeking the night better than a thousand months." },
      { title: "Break your fast in the Haram", text: "Maghrib on the Haram’s floor, with dates and Zamzam among thousands breaking their fast together." },
      { title: "The khatm", text: "The Qur’an completed in the Haram on one of the last nights, and the du‘a that follows." },
      { title: "Eid in the blessed lands", text: "Eid al-Fitr on Tuesday 9 or Wednesday 10 March, as the moon is sighted." },
      { title: "Four nights in Madinah", text: "At Al Manakha Rotana, an 8-minute walk from Masjid an-Nabawi, then home on Saturday 13 March." },
    ],
    hostsIntro: "Rawdah’s two co-founders, with the group the whole way.",
    /* Facts only, from the plan below and the FAQs (Eid on Tue 9 or Wed 10 March; Makkah to Madinah on Tue 9 March). */
    gettingThere: {
      label: "Getting there",
      title: "*Saudia*, from London Heathrow",
      intro: "An overnight flight on Saturday 27 February, straight to Makkah on arrival; home from Madinah on Saturday 13 March.",
    },
    flightScene: { from: "London Heathrow", fromWhen: "Sat 27 Feb · 22:05", to: "Jeddah", toWhen: "Sun 28 Feb · 07:10" },
    stay: {
      label: "Where you’ll stay",
      title: "Ten nights in *Makkah*, four in *Madinah*",
      intro: "Novotel Thakher City in Makkah, with its shuttle to the Haram, then Al Manakha Rotana, a short walk from Masjid an-Nabawi.",
    },
    eid: {
      label: "After the last ten nights",
      title: "Eid in *the blessed lands*",
      text: "Eid al-Fitr falls on Tuesday 9 or Wednesday 10 March, as the moon is sighted. Either way, you spend it in the blessed lands, then go on to Madinah.",
    },
    madinah: {
      label: "Madinah",
      title: "Four nights in *Madinah*",
      intro: "In the city of the Prophet ﷺ, where the Rawdah is.",
      /* Six, not two (Jibril, 27 Nov 2026: "why is the medinah section so empty"): all from the plan and the poster. The
         train is the poster's Haramain train; breakfast and the flight home are in the plan. */
      moments: [
        { title: "The Haramain train", text: "From Makkah to Madinah on the high-speed train." },
        { title: "Every salah in Masjid an-Nabawi", text: "Al Manakha Rotana is an 8-minute walk away." },
        { title: "Jumuah in Masjid an-Nabawi", text: "Friday 12 March, a week after Jumuah in Masjid al-Haram." },
        { title: "Madinah ziyarah", text: "Visits to the historic sites of the city, with your guides." },
        { title: "Breakfast each morning", text: "Included at the hotel in Madinah." },
        { title: "Home from Madinah", text: "Saudia on Saturday 13 March, via Jeddah to Heathrow." },
      ],
      photo: {
        src: "/images/group-photos/group-photos-05.jpg",
        width: 1350,
        height: 2400,
        alt: "Rawdah's last group on the roof of Masjid an-Nabawi at golden hour, a minaret behind them.",
        caption: "Our last group on the roof of Masjid an-Nabawi, August 2026",
      },
    },
    /* Checked 20 Nov 2026: al-Bukhari 1782 and Muslim 1256 (Ibn ‘Abbas); Surah al-Qadr 97:3; the takbir of Eid. */
    verses: {
      open: { ar: "إِنَّ عُمْرَةً فِي رَمَضَانَ حَجَّةٌ", text: "‘Umrah in Ramadan is equal to a Hajj.", source: "The Prophet ﷺ · al-Bukhari and Muslim" },
      nights: { ar: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ", text: "The Night of Decree is better than a thousand months.", source: "Surah al-Qadr, 97:3" },
      eid: { ar: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، لَا إِلٰهَ إِلَّا اللهُ، وَاللهُ أَكْبَرُ، اللهُ أَكْبَرُ، وَلِلّٰهِ الْحَمْدُ", text: "Allah is the Greatest; there is no god but Allah; and to Allah belongs all praise.", source: "The takbir of Eid" },
    },
    closeVerse: {
      ar: "مَا بَيْنَ بَيْتِي وَمِنْبَرِي رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ",
      text: "“What is between my house and my minbar is a garden from the gardens of Paradise.”",
      source: "The Prophet ﷺ · reported by al-Bukhari and Muslim",
    },
    nights: {
      label: "Ramadan in the Haram",
      title: "The last ten nights, at *the House of Allah*",
      intro: "Ten nights in Makkah for the last ten of Ramadan, then Eid in the blessed lands.",
      items: [
        { title: "Taraweeh in the Haram", text: "Each night after Isha, behind the imams of Masjid al-Haram." },
        { title: "Qiyam and Laylat al-Qadr", text: "The night prayer of the last ten, seeking the night better than a thousand months." },
        { title: "Break your fast in the Haram", text: "Maghrib on the Haram’s floor, with dates and Zamzam among thousands breaking their fast together." },
        { title: "The khatm", text: "The Qur’an completed in the Haram on one of the last nights, and the du‘a that follows." },
      ],
    },
    /* Our last trip: the home page's section (facts, the team with Ustadh Abdulrahman Hassan, the photos), which
     *  replaced the poster card and photo strip (Jibril, 27 Nov 2026: "making the client trust us more"). */
    lastTrip: true,
    /* No Hajj band for now: on a one-trip page it confused people (Jibril, 19 Nov 2026). */
    /* From the About page and V1, Rawdah's own words (19 Nov 2026: only this page is live, so its best bits come here). */
    forWho: [
      { title: "Brothers, sisters and families", text: "Travel as a family, or join the group on your own." },
      { title: "Coming alone", text: "You share a room with travellers of the same gender, and you’re part of the group from the first day." },
      { title: "Your first Umrah", text: "Each rite is explained before you perform it." },
    ],
    why: {
      label: "Why Rawdah",
      title: "Rawdah means *garden*.",
      ar: "روضة",
      text: "In the Prophet’s Mosque in Madinah, the space between his house and his minbar is called al-Rawdah. The Prophet ﷺ described it as a garden from the gardens of Paradise.",
      source: "Reported by al-Bukhari and Muslim.",
      photo: { src: "/images/vest-back/vest-back-02.jpg", alt: "The back of a Rawdah Tours fleece, the logo among the date palms.", caption: "The Rawdah team, August 2026" },
      reasons: [
        { title: "Learning at every step", text: "Teachers with the group, and every rite explained." },
        { title: "Learning before you leave", text: "Preparation before you fly, so you reach each rite with clarity instead of worry." },
        { title: "Travelling as one", text: "One group, from the first message to home." },
        { title: "Looked after", text: "The Rawdah Tours team with you the whole way." },
      ],
    },
    steps: [
      { title: "Send the form", text: "About a minute: your name, how to reach you and the package you want." },
      { title: "We confirm your place", text: "Your confirmation email has the bank details for the £399 deposit, and the team gets in touch to confirm your place." },
      { title: "Pay the rest in three parts", text: "On 30 November, 30 December and 30 January." },
    ],
    partner: "GGC × Rawdah Tours",
    partnerLogo: { src: "/images/brand/partners/ggc.png", width: 300, height: 100, alt: "Global Guidance Center (GGC)" },
    tagline: "The last ten nights of Ramadan in Makkah, then Eid in the blessed lands and four nights in Madinah.",
    /** Booking open on WhatsApp, deposits by bank transfer; card payments later (Jibril, 31 Oct 2026). */
    state: "open",
    stateStatus: "confirmed",
    dates: v("Sat 27 Feb – Sat 13 Mar 2027", "confirmed"),
    route: v([{ place: "Makkah", nights: 10 }, { place: "Madinah", nights: 4 }], "confirmed"),
    openTo: v("Brothers, sisters and families", "confirmed"),
    /* The poster (19 Nov 2026): Sheikh Yahya Raaby, special guest; guided by Ayuub Musa; Ustadh Issa Uthman. */
    teacher: v("Sheikh Yahya Raaby and Ustadh Issa Uthman", "confirmed"),
    rooms: v(roomsFromTrips("ramadan-umrah-2027"), "confirmed"),
    endedOffer: endedFromTrips("ramadan-umrah-2027"),
    deposit: v(399, "confirmed"),
    /** Three payments after the deposit on every package (30 Nov, 30 Dec, 30 Jan). */
    months: v(3, "confirmed"),
    flights: v("Saudia from London Heathrow", "confirmed"),
    hotels: { makkah: v("Novotel Thakher City Makkah", "confirmed"), madinah: v("Al Manakha Rotana", "confirmed") },
    bookingSlug: "ramadan-umrah-2027",
    intro:
      "A joint Ramadan pilgrimage with GGC. Fly from Heathrow on the night of 27 February and go straight to Makkah for the last ten days of Ramadan. Ten nights there, then Eid in the blessed lands and four nights in Madinah, home on 13 March.",
    introStatus: "draft",
    highlights: [
      v("Ten nights in Makkah, then four in Madinah", "confirmed"),
      v("Saudia from Heathrow, 2 × 23kg bags each", "confirmed"),
      v("Hotels: Novotel Thakher City and Al Manakha Rotana", "confirmed"),
      v("From £1,999 with flights, £1,299 ground only; a £399 deposit", "confirmed"),
    ],
    confirmed: [
      { title: "Dates and flights", text: "27 February to 13 March 2027, with Saudia." },
      { title: "Hotels", text: "Novotel Thakher City Makkah and Al Manakha Rotana." },
      { title: "Packages", text: "With flights: quad £1,999, triple £2,249, double £2,449. Ground only: quad £1,299, triple £1,399, double £1,699." },
    ],
    pending: [
      { title: "Eid", text: "Eid in the blessed lands: Tuesday 9 or Wednesday 10 March." },
    ],
    plan: {
      status: "confirmed",
      timeline: [
        { label: "27 Feb", sub: "Fly" },
        { label: "Makkah", sub: "27 Feb – 9 Mar · 10 nights", nights: 10 },
        { label: "Madinah", sub: "9 – 13 Mar · 4 nights", nights: 4 },
        { label: "13 Mar", sub: "Fly home" },
      ],
      marker: { after: 1, text: "Eid, Tue 9 or Wed 10 March" },
      flights: [
        {
          dir: "Outbound",
          date: "Sat 27 February",
          airline: "Saudia",
          route: "London Heathrow → Jeddah",
          code: "LHR – JED",
          rows: [
            { k: "Departs", v: "22:05" },
            { k: "Arrives", v: "07:10, Sun 28 Feb" },
            { k: "Baggage", v: "2 × 23kg checked, 7kg hand" },
          ],
          note: "An overnight flight, then straight to Makkah on arrival.",
        },
        {
          dir: "Return",
          date: "Sat 13 March",
          airline: "Saudia",
          route: "Madinah → Jeddah → London",
          code: "MED – LHR",
          rows: [
            { k: "Madinah → Jeddah", v: "03:35 – 04:50" },
            { k: "Jeddah layover", v: "3 hrs 40 mins" },
            { k: "Jeddah → Heathrow", v: "08:30 – 12:15" },
            { k: "Baggage", v: "2 × 23kg checked, 7kg hand" },
          ],
        },
      ],
      hotels: [
        {
          city: "Makkah",
          nights: 10,
          name: "Novotel Thakher City Makkah",
          slot: "hotel-novotel-thakher",
          size: [1800, 1350],
          /* The hotel's own photos (Accor), sent by Jibril 16 Nov 2026. The first is the slot photo. */
          more: [
            { src: "/images/hotels/novotel-thakher-room.jpg", alt: "A room at Novotel Thakher City Makkah.", width: 1800, height: 1350 },
            { src: "/images/hotels/novotel-thakher-prayer-hall.jpg", alt: "The hotel’s prayer hall.", width: 1800, height: 1350 },
            { src: "/images/hotels/novotel-thakher-restaurant.jpg", alt: "The hotel restaurant.", width: 1800, height: 1350 },
          ],
          /* From the hotel's own listings (Accor; trip.com, 19 Nov 2026): in Thakher, out of the centre, about 10 minutes
             by car from the Haram, with a shuttle to and from it, an in-house mosque and three restaurants. */
          walk: { text: "About 10 min by car · hotel shuttle to the Haram", by: "shuttle" },
          about: "A modern Novotel in Makkah’s Thakher area, out of the centre. It runs a shuttle bus to and from Masjid al-Haram, about 10 minutes away by car.",
          features: ["Shuttle to the Haram", "In-house mosque", "Three restaurants"],
          /* Meals (Jibril, 19 Nov 2026): Makkah is room only, no suhoor; breakfast in Madinah. */
          rows: [
            /* Ten nights in Makkah (Jibril, 19 Nov 2026): the night of 27 February to 9 March, landing on the 28th. */
            { k: "Nights", v: "Sat 27 Feb – Tue 9 Mar" },
            { k: "Arrival", v: "Sun 28 Feb, 21 Ramadan" },
            { k: "Meals", v: "Room only, no suhoor" },
          ],
        },
        {
          city: "Madinah",
          nights: 4,
          name: "Al Manakha Rotana",
          slot: "hotel-al-manakha-rotana",
          size: [1200, 800],
          /* The hotel's own photos (from its Hotels.com listing), sent by Jibril 16 Nov 2026. The first is the slot photo. */
          more: [
            { src: "/images/hotels/al-manakha-rotana-room-view.jpg", alt: "A room at Al Manakha Rotana, with the minarets of Masjid an-Nabawi outside.", width: 1200, height: 800 },
            { src: "/images/hotels/al-manakha-rotana-room.jpg", alt: "A room at Al Manakha Rotana.", width: 1200, height: 800 },
            { src: "/images/hotels/al-manakha-rotana-restaurant.jpg", alt: "The hotel restaurant.", width: 1200, height: 675 },
          ],
          /* From the hotel's Hotels.com and Expedia listings (19 Nov 2026): 8 minutes' walk (0.7 km) to the Prophet's
             Mosque, steps from Masjid al-Ghamamah, two restaurants and a coffee shop. */
          walk: { text: "8 min walk to Masjid an-Nabawi", by: "foot" },
          about: "In the central Haram area, about 700 m from the Prophet’s Mosque and steps from Masjid al-Ghamamah.",
          features: ["Walk to every prayer", "Breakfast daily", "Two restaurants and a coffee shop"],
          rows: [
            { k: "Check in", v: "Tue 9 Mar" },
            { k: "Check out", v: "Sat 13 Mar" },
            { k: "Meals", v: "Breakfast daily" },
          ],
          note: "We check out in the early hours for the 03:35 flight.",
        },
      ],
      /* Go with the poster: Eid in the blessed lands (Jibril, 19 Nov 2026). */
      notes: [{ tone: "moon", text: "Eid in the blessed lands: Eid al-Fitr falls on Tuesday 9 or Wednesday 10 March." }],
      /* The poster's list (19 Nov 2026), plus the hotels and the team. */
      includes: [
        v("Direct flights with Saudia, 2 × 23kg checked baggage and 7kg hand luggage", "confirmed"),
        v("A 2-year entry visa", "confirmed"),
        v("10 nights at Novotel Thakher City Makkah and 4 at Al Manakha Rotana, Madinah", "confirmed"),
        v("Ground transport, and the Haramain train", "confirmed"),
        v("Jumuah in both Harams", "confirmed"),
        v("A pre-Umrah seminar", "confirmed"),
        v("Madinah ziyarah", "confirmed"),
        v("Sheikh Yahya Raaby, Ustadh Issa Uthman and the Rawdah Tours team with the group", "confirmed"),
      ],
      /** The poster's icon row: shown as tiles above the list on poster trips. */
      perks: [
        { icon: "visa", big: "2 year", small: "Entry visa" },
        { icon: "harams", big: "Jumuah in", small: "Both Harams" },
        { icon: "seminar", big: "Pre-Umrah", small: "Seminar" },
        { icon: "bags", big: "2 × 23kg", small: "Baggage" },
        { icon: "bus", big: "Ground", small: "Transport" },
        { icon: "ziyarah", big: "Madinah", small: "Ziyarah" },
        { icon: "plane", big: "Direct", small: "Flights" },
        { icon: "train", big: "Haramain", small: "Train" },
      ],
      /* The poster's photos (Rawdah's GGC × Rawdah poster, 19 Nov 2026), cropped from it. */
      showcase: [
        { src: "/images/brand/ramadan-saudia.jpg", alt: "A Saudia aircraft above the clouds at sunset.", label: "Saudia Airlines", width: 632, height: 446 },
        { src: "/images/brand/ramadan-haramain-train.jpg", alt: "The Haramain high-speed train on its line through the desert.", label: "Haramain train", width: 628, height: 446 },
      ],
      /* The cards: facts from the poster, the PDF and Jibril only. Jumuah dates follow from the hotel dates. */
      cards: [
        { icon: "plane", big: "Direct flights", small: "with Saudia", line: "Heathrow to Jeddah, 2 × 23kg checked and 7kg hand." },
        { icon: "hotel", big: "Hotels", small: "Makkah and Madinah", line: "10 nights at Novotel Thakher City (room only), 4 at Al Manakha Rotana (breakfast daily)." },
        { icon: "visa", big: "2 year", small: "entry visa", line: "Arranged for you." },
        { icon: "train", big: "Haramain", small: "train", line: "The high-speed train between the cities." },
        { icon: "bus", big: "Ground", small: "transport", line: "The group’s transfers throughout." },
        { icon: "harams", big: "Jumuah in", small: "both Harams", line: "Fri 5 March in Makkah, Fri 12 March in Madinah." },
        { icon: "ziyarah", big: "Madinah", small: "ziyarah", line: "Visits to the historic sites of Madinah." },
        { icon: "seminar", big: "Pre-Umrah", small: "seminar", line: "Each step of Umrah explained before you perform it." },
      ],
      /* Not included (Jibril, 19 Nov 2026): no suhoor in Makkah, no ihram provided. */
      includesNote: "Not included: suhoor in Makkah, and ihram, so bring your own. Ground only covers the hotels and ground transport; you book your own flights.",
      /** Under the icon row on poster trips: what the icons don't say. Empty: the hotels card now carries room only and
       *  breakfast, so the old line only repeated it (20 Nov 2026). */
      perksAlso: [],
      /* No number of places on the page (Jibril, 20 Nov 2026: "don't say up to 60 places"). */
    },
    /* A Rawdah group for now; an Umrah poster from Rawdah will replace it (Jibril, 17 Nov 2026). */
    photo: { src: "/images/group-photos/group-photos-02.jpg", width: 2400, height: 1600, alt: "A Rawdah group together on the hill at Uhud, the mountains behind them.", position: "object-[50%_70%]" },
    more: [
      { src: "/images/group-photos/group-photos-05.jpg", alt: "The group on the roof of Masjid an-Nabawi.", position: "object-[50%_62%]" },
      { src: "/images/friends/friends-07.jpg", alt: "Two travellers in ihram, smiling, suitcases behind them.", position: "object-[50%_35%]" },
    ],
    waText: say.nextUmrah,
  };

export const journeys: Journey[] = [
  {
    slug: "hajj-2027",
    kind: "hajj",
    name: "Hajj 2027",
    tagline: "A Hajj prepared with knowledge, care and intention.",
    state: "interest",
    stateStatus: "confirmed",
    dates: v("Published on Nusuk with the packages", "confirmed"),
    route: v([{ place: "Makkah" }, { place: "Mina" }, { place: "Arafah" }, { place: "Muzdalifah" }], "draft"),
    openTo: v("Brothers and sisters, and children over 12", "confirmed"),
    teacher: v("The Rawdah Tours team", "confirmed"), // Abu Abdulaziz removed for now (Ayuub, 2 Nov 2026)
    priceNote: v("Packages and prices are published on Nusuk", "confirmed"),
    intro:
      "Hajj 2027 is Rawdah’s current Hajj campaign. Register with us now and we guide you through the Nusuk application step by step. When the packages appear on Nusuk, we tell you which package to choose from the authorised provider we work with, prepare you for the rites, and stay with the group on the ground from start to finish.",
    introStatus: "confirmed",
    highlights: [
      v("Registering commits you to nothing", "confirmed"),
      v("Help with your Nusuk application", "confirmed"),
      v("Learning before departure", "confirmed"),
      v("Our team on the ground throughout", "confirmed"),
      v("Led by the Rawdah Tours team", "confirmed"),
    ],
    /** The days of Hajj in outline. Uncontested; the guide teaches the detail. */
    itinerary: v(
      [
        { day: "In the UK", title: "Prepare", text: "Learning sessions on the rites, your package confirmed on Nusuk, and your questions answered before you leave." },
        { day: "8 Dhul Hijjah", title: "Mina", text: "To Mina in ihram, on the day of Tarwiyah." },
        { day: "9 Dhul Hijjah", title: "Arafah, then Muzdalifah", text: "The Day of Arafah in worship and du‘a until sunset, then the night at Muzdalifah." },
        { day: "10 Dhul Hijjah", title: "Eid al-Adha", text: "The stoning at Jamarat al-‘Aqabah, the sacrifice, shaving or trimming, and tawaf al-ifadah." },
        { day: "11–13 Dhul Hijjah", title: "The days of Tashreeq", text: "In Mina, stoning the three Jamarat each day." },
        { day: "Before you leave", title: "Farewell tawaf", text: "A last tawaf of the Ka‘bah before the journey home." },
      ],
      "draft",
    ),
    confirmed: [
      { title: "Hajj 2027", text: "Rawdah’s current Hajj campaign." },
      { title: "Interest only", text: "Registering starts a conversation. It doesn’t reserve a place or take any payment." },
      { title: "The team", text: "The Rawdah Tours team, with you throughout." },
      { title: "Booking on Nusuk", text: "You book and pay directly on Nusuk. Rawdah does not collect Hajj package payments." },
    ],
    pending: [
      { title: "Dates and length", text: "The travel window and how long the trip lasts." },
      { title: "Packages and prices", text: "Published on Nusuk with their terms when approved." },
      { title: "Accommodation", text: "Hotels, rooms and the accommodation plan." },
      { title: "Services", text: "Transport, services and the schedule for each package." },
      { title: "Visa requirements", text: "Set out in the official platform information." },
    ],
    photo: { src: slot("hajj-arafah"), width: 1280, height: 853, alt: "Pilgrims in ihram making du‘a on the Day of Arafah, the mountains behind them.", position: "object-[50%_40%]" },
    cardPhoto: { src: slot("hajj-makkah"), position: "object-[50%_60%]" },
    more: [
      { src: "/images/teaching/teaching-06.jpg", alt: "A Rawdah preparation session in the UK.", position: "object-[50%_60%]" },
      { src: "/images/friends/friends-09.jpg", alt: "Two travellers in ihram at night, the clock tower behind them.", position: "object-[50%_40%]" },
    ],
    waText: say.hajj,
  },
  ramadanReveal ? ramadanFull : ramadanTeaser,
  {
    slug: "path-of-purity-ii",
    kind: "umrah",
    name: "Path of Purity II: Summer Edition",
    tagline: "Eleven days in Madinah and Makkah, August 2026.",
    state: "past",
    stateStatus: "confirmed",
    dates: v("4–15 August 2026", "confirmed"),
    route: v([{ place: "Madinah", nights: 5 }, { place: "Makkah", nights: 5 }], "confirmed"),
    openTo: v("Brothers, sisters and families", "confirmed"),
    teacher: v("Ustadh Issa Uthman and Ustadh Abdulrahman Hassan", "confirmed"),
    rooms: v(roomsFromTrips("path-of-purity-ii"), "confirmed"),
    /** V1 terms: quad without flights £1,040. The poster says £1,099 without flights; the terms win. */
    landOnly: v(1040, "confirmed"),
    deposit: v(500, "confirmed"),
    flights: v("Qatar Airways from London Heathrow", "confirmed"),
    hotels: { madinah: v("Peninsula Worth Hotel ★★★★★", "confirmed"), makkah: v("Address Jabal Omar ★★★★★", "confirmed") },
    bookingSlug: "path-of-purity-ii",
    intro:
      "Our summer Umrah began in Madinah: five nights near Masjid an-Nabawi with lessons on the seerah and the history of the city. Then a VIP coach to Makkah, five nights at Address Jabal Omar, and Umrah completed together, step by step.",
    introStatus: "evidenced",
    highlights: [
      v("5 nights in Madinah, then 5 in Makkah", "confirmed"),
      v("Peninsula Worth and Address Jabal Omar, both 5★", "confirmed"),
      v("Qatar Airways from Heathrow", "confirmed"),
      v("Two guides and teachers, and the Rawdah Tours team", "confirmed"),
    ],
    itinerary: v(
      [
        { day: "Madinah, 5 nights", title: "The City of the Prophet ﷺ", text: "Near Masjid an-Nabawi. Lessons on the seerah and the history of the city, prayers in the Prophet’s Mosque, and ziyarah to Quba and Uhud." },
        { day: "The road", title: "VIP coach to Makkah", text: "The guides travel with the group and use the road to prepare everyone for Umrah." },
        { day: "Makkah, 5 nights", title: "Makkah and Umrah", text: "Address Jabal Omar, steps from Masjid al-Haram. Umrah guided rite by rite: ihram, niyyah, tawaf, sa‘i and tahallul." },
        { day: "15 August", title: "Home", text: "The flight back to Heathrow, with a group that started as strangers." },
      ],
      "evidenced",
    ),
    photo: { src: "/images/group-photos/group-photos-03.jpg", width: 3000, height: 2250, alt: "The Path of Purity II group in ihram at night, ready for Umrah.", position: "object-[50%_55%]" },
    more: [
      { src: "/images/group-photos/group-photos-02.jpg", alt: "The group at Uhud.", position: "object-[50%_70%]" },
      { src: "/images/friends/friends-08.jpg", alt: "Two travellers at Masjid an-Nabawi in the evening.", position: "object-[40%_35%]" },
    ],
    waText: say.nextUmrah,
  },
];

export const journey = (slug: string) => journeys.find((j) => j.slug === slug);

export const fromPrice = (j: Journey) => {
  const all = j.rooms?.value ?? [];
  const withFlights = all.filter((r) => r.flights !== false);
  const list = withFlights.length ? withFlights : all;
  return list.length ? Math.min(...list.map((r) => r.price)) : null;
};

export const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

/** The monthly payment after the deposit, rounded up to the pound. */
export const monthly = (total: number, deposit: number, months: number) => Math.ceil((total - deposit) / months);

export const nightsOf = (j: Journey) => j.route.value.reduce((n, l) => n + (l.nights ?? 0), 0);

/** "Madinah 5 nights, then Makkah 5 nights" or "Makkah, Mina, Arafah and Muzdalifah". */
export function routeText(j: Journey) {
  const legs = j.route.value;
  if (legs.every((l) => l.nights)) return legs.map((l) => `${l.place} ${l.nights} nights`).join(", then ");
  const names = legs.map((l) => l.place);
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];
}

/** Who we work with (Jibril, 31 Oct 2026): partners, airlines, hotels, travel and Hajj. Links are each one's own site. */
export const partners = {
  label: "Who we travel with",
  headline: "Airlines, hotels and platforms",
  groups: [
    {
      title: "Partners",
      items: [
        {
          name: "Global Guidance Center",
          what: "Our partner for Ramadan 1448: GGC brings guidance from the Qur’an into everyday life.",
          href: "https://ggcenter.org",
          logo: { src: "/images/brand/partners/ggc.png", width: 300, height: 100, alt: "GGC" },
        },
      ],
    },
    {
      title: "Flights",
      items: [
        ...(ramadanReveal ? [{ name: "Saudia", what: "Ramadan Umrah 2027, from Heathrow", href: "https://www.saudia.com", logo: { src: "/images/brand/partners/saudia.png", width: 246, height: 311, alt: "Saudia", tall: true } }] : []),
        { name: "Qatar Airways", what: "Path of Purity II, August 2026", href: "https://www.qatarairways.com", logo: { src: "/images/brand/partners/qatar-airways.png", width: 846, height: 240, alt: "Qatar Airways" } },
      ],
    },
    {
      title: "Hotels",
      items: [
        ...(ramadanReveal
          ? [
              { name: "Novotel Makkah Thakher City", what: "Makkah, Ramadan 2027 (Accor)", href: "https://all.accor.com/hotel/B3H1/index.en.shtml", logo: { src: "/images/brand/partners/accor.png", width: 380, height: 317, alt: "Accor", tall: true } },
              { name: "Al Manakha Rotana", what: "Madinah, Ramadan 2027", href: "https://www.rotana.com/almanakharotana", logo: { src: "/images/brand/partners/rotana.png", width: 682, height: 240, alt: "Rotana" } },
            ]
          : []),
        { name: "Address Jabal Omar", what: "Makkah, August 2026", href: "https://www.addresshotels.com", logo: { src: "/images/brand/partners/address.png", width: 400, height: 334, alt: "Address Jabal Omar Makkah", tall: true } },
      ],
    },
    {
      title: "Travel and Hajj",
      items: [
        { name: "Haramain High Speed Railway", what: "The train between Makkah, Jeddah and Madinah", href: "https://sar.com.sa", logo: { src: "/images/brand/partners/haramain.png", width: 1024, height: 400, alt: "Haramain High Speed Railway", tall: true } },
        { name: "Nusuk Hajj", what: "Where Hajj packages are booked", href: "https://hajj.nusuk.sa/?language=en", logo: { src: "/images/brand/partners/nusuk.png", width: 777, height: 240, alt: "Nusuk Hajj" } },
      ],
    },
  ] as { title: string; items: { name: string; what: string; href?: string; logo?: { src: string; width: number; height: number; alt: string; tall?: boolean } }[] }[],
};

/* ------------------------------------------------------------------------ */
/* Private Umrah                                                             */
/* ------------------------------------------------------------------------ */

/** The planner's hotel choices (the keys). The numbers were our guesses and are no longer shown (31 Oct 2026). */
export const privatePricing = {
  status: "proposed" as Status,
  perNight: { "4★": 70, "5★ by the Haram": 125 } as Record<string, number>,
  flights: 650,
  visaAndTransport: 220,
  sharingDiscount: { 1: 1.6, 2: 1, 3: 0.85, 4: 0.75 } as Record<number, number>,
};

export const privatePage = {
  label: "Private & family Umrah",
  headline: "Private Umrah, planned around you.",
  text: "For families, couples and friends who can’t make a group date. Tell us what you need below and we’ll come back with real options.",
  points: [
    { title: "Any week you choose", text: "Any week of the year, school holidays included.", status: "confirmed" as Status },
    { title: "Hotels to suit you", text: "Any of the five-star hotels by the Haramain in Makkah and Madinah, or affordable, economical hotels.", status: "confirmed" as Status },
    { title: "Your order, your pace", text: "Madinah or Makkah first, as many nights in each as you like.", status: "confirmed" as Status }, // Jibril, 29 Nov 2026
    { title: "Visa and transport", text: "We process your visa and arrange your transport on the ground.", status: "confirmed" as Status },
  ],
  /** Not the Ka‘bah (Jibril, 29 Nov 2026: "not of the kaaba like rn"): the umbrellas of Masjid an-Nabawi until Rawdah
      sends a real family photo. */
  photo: { src: slot("family-madinah"), alt: "Pilgrims walking beneath the umbrellas of Masjid an-Nabawi.", position: "object-[50%_45%]" },
};

/* ------------------------------------------------------------------------ */
/* Groups & organisations                                                    */
/* ------------------------------------------------------------------------ */

export const groupsPage = {
  label: "Groups & organisations",
  headline: "Umrah for your organisation, planned around your people.",
  text: "Masjids, societies, charities and workplaces. Your people, your reasons for going: we plan the trip around your group, handle every booking, and travel with you.",
  who: groupsBand.who,
  offers: [
    { title: "Planned around you", text: "Dates, length and pace agreed with you, with lessons built around what your group is studying.", status: "proposed" as Status },
    { title: "Payment that suits you", text: "We agree the payment method and amounts with your organisation.", status: "confirmed" as Status },
    { title: "Bring your teacher", text: "Your imam or teacher leads the lessons, or one of ours travels with you.", status: "confirmed" as Status },
    { title: "Our team on the ground", text: "We travel with your group and look after it in both cities.", status: "evidenced" as Status },
    { title: "A session before you fly", text: "A preparation session for your group in the UK.", status: "evidenced" as Status },
  ],
  steps: [
    { title: "Get in touch", text: "Your group, rough numbers and when you’re thinking of going." },
    { title: "We meet", text: "In person or on a call, to understand your group." },
    { title: "We plan it with you", text: "Dates, hotels, lessons and the price, agreed together." },
    { title: "Your people sign up", text: "Everyone books their place with us, and payment is arranged as agreed." },
    { title: "We go together", text: "We meet the group at the airport and look after it until you land home." },
  ],
  questions: [
    { q: "How does payment work?", a: "We agree the payment method and amounts with you when we plan the trip.", status: "confirmed" as Status },
    { q: "Can our own teacher lead the lessons?", a: "Yes, and we plan the days around them. If you don’t have one, one of ours can come.", status: "confirmed" as Status },
    { q: "What size of group works?", a: "Any size. Hotels and transport are set around your numbers.", status: "confirmed" as Status },
    { q: "How early should we get in touch?", a: "At least two months before you’d like to travel.", status: "confirmed" as Status },
  ],
  photo: { src: "/images/group-photos/group-photos-02.jpg", alt: "A Rawdah group together on the hill at Uhud, mountains behind them.", position: "object-[50%_55%]" }, // Jibril, 30 Nov 2026
};

/* ------------------------------------------------------------------------ */
/* About                                                                     */
/* ------------------------------------------------------------------------ */

export const about = {
  label: "About Rawdah Tours",
  headline: "A journey to the sacred cities should change you.",
  /** V1 about page, lightly edited. */
  story: [
    { text: "Rawdah Tours is a UK company running guided Umrah trips rooted in worship, knowledge and real community, and preparing a group for Hajj 2027.", status: "evidenced" as Status },
    { text: "Our trips are led by certified ustadhs and experienced guides who stay with the group throughout: not just on arrival and departure, but at every step, from the first lesson in Madinah to the final tawaf in Makkah.", status: "evidenced" as Status },
    { text: "We take care of the logistics so you can give your attention to worship. Many operators offer packages; we try to offer a journey. The difference is in the knowledge, the care and the company.", status: "evidenced" as Status },
  ],
  /** V1: the quote on Ustadh Abdulrahman Hassan’s guide card (app/page.tsx GUIDES). */
  quote: v("A teacher’s role is not to fill your mind, but to show you the path.", "evidenced"),
  values: [
    { title: "Learning at every step", text: "Teachers with the group, and every rite explained.", status: "evidenced" as Status },
    { title: "Travelling as one", text: "One group, from the first message to home.", status: "evidenced" as Status },
    { title: "Plain answers", text: "What’s confirmed and what isn’t yet, said clearly.", status: "evidenced" as Status },
    { title: "Looked after", text: "The Rawdah Tours team with you the whole way.", status: "confirmed" as Status },
  ],
};
