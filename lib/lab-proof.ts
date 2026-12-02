import { lab, type TrackId } from "@/lib/lab";

export interface DocPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  track?: TrackId;
  date?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  track?: TrackId;
  date?: string;
}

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

export const hasProof = docPhotos.length > 0 || testimonials.length > 0;

export interface RatingSummary {
  count: number;
  average: number;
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

export function formatAverage(value: number) {
  return value.toFixed(1).replace(".", ",");
}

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
