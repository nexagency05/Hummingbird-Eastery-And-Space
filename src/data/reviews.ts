import { site } from "@/data/site";

/**
 * AGGREGATE RATINGS BELOW ARE REAL (public listings, verified June 2026)
 * and are safe to display + use in JSON-LD.
 */
export const reviewAggregate = {
  google: site.ratings.google,
  tripadvisor: site.ratings.tripadvisor,
};

export type Review = {
  name: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
  source: "Google" | "Tripadvisor";
};

/**
 * ⚠️ REPRESENTATIVE REVIEW TEXT — PLACEHOLDER CONTENT.
 * The aggregate score/count above are real, but these individual quotes are
 * samples written to reflect common review themes. Before launch, replace them
 * with real, attributed Google reviews (copy verbatim, or wire up the Google
 * Places API) so nothing is misrepresented to visitors.
 */
export const reviews: Review[] = [
  {
    name: "Dewi Anggraini",
    initials: "DA",
    rating: 5,
    date: "2 minggu lalu",
    source: "Google",
    text: "Tempat andalan kami untuk akhir pekan keluarga. Anak-anak langsung lari ke playground, sementara kami bisa menikmati makanan dengan tenang. Tempatnya cantik, staf ramah, dan rendangnya luar biasa.",
  },
  {
    name: "Michael Tanuwijaya",
    initials: "MT",
    rating: 5,
    date: "1 bulan lalu",
    source: "Google",
    text: "Salah satu restoran tercantik di Bandung. Cahaya alami, banyak tanaman hijau, dan salmonnya dimasak sempurna. Kami booking VIP room untuk ulang tahun ibu dan semuanya berjalan mulus.",
  },
  {
    name: "Sarah Wijaya",
    initials: "SW",
    rating: 5,
    date: "3 minggu lalu",
    source: "Google",
    text: "Datang bersama balita saya dan sepanjang waktu terasa santai. High chair tersedia, menu anak lengkap, dan area bermain yang aman terlihat dari meja. Akhirnya ada tempat premium yang benar-benar ramah anak.",
  },
  {
    name: "Andre Pratama",
    initials: "AP",
    rating: 5,
    date: "1 minggu lalu",
    source: "Google",
    text: "Makan malam rombongan 14 orang — meja panjang komunalnya pas sekali. Pelayanan tetap sigap meski sedang ramai. Pasta dan pizzanya disukai semua orang.",
  },
  {
    name: "Putri Lestari",
    initials: "PL",
    rating: 4,
    date: "2 bulan lalu",
    source: "Google",
    text: "Interiornya memukau dan kopinya enak banget. Memang penuh saat akhir pekan, jadi sebaiknya reservasi dulu. Pasti balik lagi untuk brunch di area taman.",
  },
  {
    name: "Daniel Halim",
    initials: "DH",
    rating: 5,
    date: "1 bulan lalu",
    source: "Tripadvisor",
    text: "Benar-benar terasa seperti rumah kedua. Kami merayakan anniversary di sini dan suasana malamnya sungguh magis. Sepadan dengan reputasinya.",
  },
  {
    name: "Rani Kusuma",
    initials: "RK",
    rating: 5,
    date: "5 hari lalu",
    source: "Google",
    text: "Tiga generasi keluarga kami rutin makan di sini. Ada yang cocok untuk nenek, untuk kami, dan untuk si kecil. Dessert-nya — terutama Panookie — tak terlupakan.",
  },
  {
    name: "Kevin Santoso",
    initials: "KS",
    rating: 5,
    date: "3 bulan lalu",
    source: "Google",
    text: "Luas, tenang, dan sangat bersih. Parkir mudah, tim yang ramah, dan playground anak benar-benar penyelamat. Beginilah seharusnya makan bersama keluarga.",
  },
];

/** Themes pulled out as trust badges. */
export const reviewHighlights = [
  "Ramah keluarga dengan playground anak",
  "Pelayanan hangat dan penuh perhatian",
  "Interior cantik dengan cahaya alami",
  "Pas untuk perayaan rombongan besar",
];
