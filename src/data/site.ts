/**
 * Single source of truth for business details (NAP), links and brand copy.
 * Verified against Google Maps / public listings (June 2026).
 *
 * ⚠️ Replace `url` with the real production domain before launch — it drives
 *    canonical tags, sitemap, Open Graph and JSON-LD.
 */
export const site = {
  name: "Hummingbird Eatery & Space",
  shortName: "Hummingbird Eatery",
  legalName: "Hummingbird Eatery & Space",
  tagline: "Tempat Keluarga Berkumpul, Cerita Bermula",
  city: "Bandung",
  // TODO: replace with the real domain at launch
  url: "https://www.hummingbirdeateryandspace.com",
  description:
    "Destinasi kuliner keluarga premium di jantung Kota Bandung. Keramahan yang hangat, menu lengkap sepanjang hari, ruang yang indah, dan area bermain anak — rumah kedua yang menghangatkan.",

  // Contact
  whatsapp: "628112115168",
  phoneDisplay: "+62 811-2115-168",
  landline: "(022) 4212582",

  address: {
    street: "Jl. Progo No. 16",
    area: "Citarum, Kec. Bandung Wetan",
    city: "Kota Bandung",
    region: "Jawa Barat",
    postalCode: "40115",
    country: "ID",
    full: "Jl. Progo No. 16, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115",
  },

  geo: { lat: -6.9049353, lng: 107.6183885 },

  // Open every day, 7 AM – 10 PM
  hours: {
    label: "Buka Setiap Hari",
    days: "Senin – Minggu",
    open: "07:00",
    close: "22:00",
    display: "07.00 – 22.00 WIB",
    schema: "Mo-Su 07:00-22:00",
  },

  maps: {
    place:
      "https://www.google.com/maps/place/Hummingbird+Eatery+%26+Space/@-6.9049353,107.6183885,17z/data=!3m1!4b1!4m6!3m5!1s0x2e68e64bab32ae69:0x762cf46343d39f96!8m2!3d-6.9049353!4d107.6183885",
    embed:
      "https://maps.google.com/maps?q=Hummingbird%20Eatery%20%26%20Space%2C%20Jl.%20Progo%20No.16%2C%20Bandung&t=&z=16&ie=UTF8&iwloc=&output=embed",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=-6.9049353,107.6183885&destination_place_id=ChIJaa4yq0vmaC4Rlp_TQ2P0LHY",
    reviews:
      "https://www.google.com/maps/place/Hummingbird+Eatery+%26+Space/@-6.9049353,107.6183885,17z/data=!4m6!3m5!1s0x2e68e64bab32ae69:0x762cf46343d39f96!8m2!3d-6.9049353!4d107.6183885",
  },

  social: {
    instagram: "https://www.instagram.com/hummingbirdeateryandspace/",
    instagramHandle: "@hummingbirdeateryandspace",
    facebook: "https://www.facebook.com/people/Hummingbird-Eatery/100045734060826/",
    twitter: "https://x.com/hummingbird_eat",
  },

  ordering: {
    gofood:
      "https://gofood.co.id/bandung/restaurant/hummingbird-eatery-and-space-progo-8c69e734-346f-4b99-bbba-023fe77c5a9a",
    grabfood:
      "https://food.grab.com/id/en/restaurant/hummingbird-eatery-citarum-delivery/IDGFSTI0000089w",
  },

  /** Real aggregate ratings (public listings, June 2026). */
  ratings: {
    google: {
      value: 4.7,
      count: 10149,
      url: "https://www.google.com/maps/place/Hummingbird+Eatery+%26+Space/@-6.9049353,107.6183885,17z",
    },
    tripadvisor: {
      value: 4.8,
      count: 5070,
      rank: 2,
      total: 1326,
      url: "https://www.tripadvisor.com/Restaurant_Review-g297704-d2368427-Reviews-Hummingbird_Eatery_Space-Bandung_West_Java_Java.html",
    },
  },

  priceRange: "Rp Rp",
  servesCuisine: ["Indonesian", "Western", "Italian", "Asian", "Coffee"],
} as const;

export type Site = typeof site;
