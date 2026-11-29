import { lab, type TrackId } from "@/lib/lab";

/* -------------------------------------------------------------------------- */
/*  Nefer Lab: dokumentasi belajar dan testimoni                               */
/*                                                                            */
/*  Ini satu-satunya file yang perlu kamu edit untuk mengisi bagian tersebut.  */
/*  Selama kedua daftar di bawah kosong, bagian "Testimoni" tidak tampil di    */
/*  halaman maupun di navigasi. Begitu ada isinya, ia muncul otomatis.         */
/* -------------------------------------------------------------------------- */

export interface DocPhoto {
  /** ID unik, bebas, tanpa spasi. */
  id: string;
  /** Path dari folder public/, misalnya "/lab/dokumentasi/sesi-3.jpg". */
  src: string;
  /** Deskripsi gambar untuk pembaca layar. Jelaskan isi fotonya. */
  alt: string;
  /** Teks singkat yang tampil di atas foto dan di lightbox. */
  caption: string;
  /** Opsional: untuk filter dan warna label. */
  track?: TrackId;
  /** Opsional: "2026-12" atau "2026-12-20". */
  date?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  /** Misalnya "Orang tua Rafi (12 tahun)" atau "Murid Developer Track". */
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  track?: TrackId;
  /** Opsional: "2026-12" atau "2026-12-20". */
  date?: string;
}

/**
 * Foto dokumentasi sesi belajar. Taruh file gambar di `public/lab/dokumentasi/`.
 *
 * Penting: kalau ada anak di foto, pastikan orang tua/wali sudah setuju fotonya dipublikasikan.
 * Foto layar (hasil project, kode, game) lebih aman daripada foto wajah.
 */
export const docPhotos: DocPhoto[] = [
  {
    id: "dev-sesi-backend-api",
    src: "/lab/dokumentasi/dev-sesi-backend-api.jpg",
    alt: "Layar laptop menampilkan kode REST API dan pengujian endpoint untuk project Web & Back-End",
    caption: "Sesi Developer Track: praktik membangun REST API & database",
    track: "developer",
    date: "2026-12",
  },
  {
    id: "dev-sesi-fullstack-review",
    src: "/lab/dokumentasi/dev-sesi-fullstack-review.jpg",
    alt: "Tampilan aplikasi web fullstack hasil proyek murid Developer Track saat sesi code review",
    caption: "Hands-on & diskusi code review proyek web fullstack",
    track: "developer",
    date: "2026-12",
  },
  {
    id: "junior-sesi-3-catch-the-fruit",
    src: "/lab/dokumentasi/junior-sesi-3-catch-the-fruit.jpg",
    alt: "Layar murid menampilkan game Catch the Fruit buatan sendiri di Scratch",
    caption: "Sesi 3 Junior Track: game Catch the Fruit pertama",
    track: "junior",
    date: "2026-11",
  },
  {
    id: "creator-sesi-landing-page",
    src: "/lab/dokumentasi/creator-sesi-landing-page.jpg",
    alt: "Tampilan desain dan kode landing page responsif buatan murid Creator Track",
    caption: "Creator Track: merancang dan mempublikasikan landing page",
    track: "creator",
    date: "2026-11",
  },
];

/**
 * Testimoni asli dari murid atau orang tua. Pakai kata-kata mereka apa adanya, dan minta izin
 * sebelum menampilkan nama.
 */
export const testimonials: Testimonial[] = [
  {
    id: "ahmad-developer-track",
    name: "Ahmad",
    role: "17 Tahun (Developer Track: Web & Back-End)",
    rating: 5,
    quote:
      "Seneng banget kak bisa konsisten belajar di Nefer Lab sampai dapat apresiasi kayak gini. Banyak hal baru yang aku pelajari di Web & Back-End, dan ngerasa pelan-pelan skill coding-ku makin berkembang. Semoga ke depannya bisa terus konsisten bikin proyek yang lebih keren lagi!",
    track: "developer",
    date: "2026-12",
  },
  {
    id: "william-developer-track",
    name: "William",
    role: "18 Tahun (Developer Track: Fullstack & Web Dev)",
    rating: 5,
    quote:
      "Nefer Lab ngasih wadah belajar yang pas banget buat pemula yang mau mulai terjun ke dunia programming & development. Di kelasnya juga ada sesi hands-on praktik langsung serta sesi diskusi sama kakak mentor yang bikin materi jauh lebih mudah dipahami. Tiada kata terlambat untuk mulai belajar hal baru!",
    track: "developer",
    date: "2026-12",
  },
  {
    id: "kusuma-developer-track",
    name: "Kusuma",
    role: "18 Tahun (Developer Track: Web & Back-End)",
    rating: 5,
    quote:
      "Selama mengikuti mentoring dari awal, saya mendapatkan banyak wawasan baru terutama di bidang Web & Back-End. Materi yang diberikan kakak mentor juga terstruktur dan relevan dengan praktik pemrograman saat ini. Ilmu tanpa penerapan itu rugi, karena metode belajar terbaik memang langsung praktik (learning by doing)!",
    track: "developer",
    date: "2026-12",
  },
];

/** True when there is anything to show, so the section and its nav link can hide themselves. */
export const hasProof = docPhotos.length > 0 || testimonials.length > 0;

/* ------------------------------- Helpers ---------------------------------- */

export interface RatingSummary {
  count: number;
  /** 0 when there are no reviews. */
  average: number;
  /** Counts per star value, from 5 down to 1. */
  distribution: { stars: 1 | 2 | 3 | 4 | 5; count: number }[];
}

export function ratingSummary(list: readonly Testimonial[]): RatingSummary {
  const count = list.length;
  const total = list.reduce((sum, t) => sum + t.rating, 0);
  const distribution = ([5, 4, 3, 2, 1] as const).map((stars) => ({
    stars,
    count: list.filter((t) => t.rating === stars).length,
  }));
  return { count, average: count ? total / count : 0, distribution };
}

/** 4.857 -> "4,9" (Indonesian decimal comma). */
export function formatAverage(value: number) {
  return value.toFixed(1).replace(".", ",");
}

/** "2026-12" or "2026-12-20" -> "Desember 2026". Returns undefined for missing or invalid input. */
export function formatMonthYear(date?: string) {
  if (!date) return undefined;
  const d = new Date(date.length === 7 ? `${date}-01` : date);
  if (Number.isNaN(d.getTime())) return undefined;
  return new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

/** WhatsApp link with a fill-in template, so students or parents can send a testimonial to Admin. */
export function buildTestimonialInviteUrl() {
  const message = [
    "Halo Admin Nefer Lab! Saya ingin mengirim testimoni:",
    "",
    "• Nama:",
    "• Peran (murid / orang tua):",
    "• Rating (1-5):",
    "• Testimoni:",
    "",
    "Terima kasih!",
  ].join("\n");
  return `https://wa.me/${lab.whatsapp}?text=${encodeURIComponent(message)}`;
}
