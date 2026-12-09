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
    id: "ft1",
    src: "/lab/dokumentasi/ft1.png",
    alt: "Layar menampilkan game buatan sendiri di Scratch",
    caption: "Sesi Free Trial: Game Pertama",
    track: "junior",
    date: "2026-12",
  },
  {
    id: "db",
    src: "/lab/dokumentasi/db.png",
    alt: "Layar laptop menampilkan kode REST API dan pengujian endpoint untuk project Web & Back-End",
    caption: "Sesi Developer Track: praktik membangun REST API & database",
    track: "developer",
    date: "2026-01",
  },
  {
    id: "fs",
    src: "/lab/dokumentasi/fullstack.png",
    alt: "Tampilan aplikasi web fullstack hasil proyek murid Developer Track saat sesi code review",
    caption: "Hands-on & diskusi code review proyek web fullstack",
    track: "developer",
    date: "2026-03",
  },
  {
    id: "fe",
    src: "/lab/dokumentasi/fe.png",
    alt: "Tampilan desain dan kode landing page responsif buatan murid Creator Track",
    caption: "Creator Track: merancang landing page",
    track: "creator",
    date: "2026-02",
  },
  {
    id: "makecode",
    src: "/lab/dokumentasi/makecode.png",
    alt: "Tampilan proyek MakeCode buatan murid Junior Track",
    caption: "Microsoft MakeCode Arcade: membuat game",
    track: "junior",
    date: "2026-12",
  },
  {
    id: "scratch2",
    src: "/lab/dokumentasi/scratch2.png",
    alt: "Tampilan proyek Scratch buatan murid Junior Track",
    caption: "Scratch: membuat game sederhana",
    track: "junior",
    date: "2026-12",
  },
  {
    id: "python_edublocks",
    src: "/lab/dokumentasi/python_edublocks.png",
    alt: "Tampilan proyek Python EduBlocks buatan murid Junior Track",
    caption: "Python EduBlocks: belajar pemrograman Python",
    track: "junior",
    date: "2026-12",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "ahmad-developer-track",
    name: "Ahmad",
    role: "17 Tahun (Web & Back-End)",
    rating: 5,
    quote:
      "Seneng banget kak bisa konsisten belajar di Nefer Lab sampai dapat apresiasi kayak gini. Banyak hal baru yang aku pelajari di Web & Back-End, dan ngerasa pelan-pelan skill coding-ku makin berkembang. Semoga ke depannya bisa terus konsisten bikin proyek yang lebih keren lagi!",
    track: "creator",
    date: "2026-03",
  },
  {
    id: "ortu-free-trial-01",
    name: "Bunda Ika (Adik Vano)",
    role: "10 Tahun (Free Trial Coding Scratch)",
    rating: 5,
    quote:
      "Mentor nya menyenangkan, cpt bisa ditangkap arahanny oleh bocil 🫰🏻",
    track: "junior",
    date: "2026-12",
  },
  {
    id: "ortu-free-trial-02",
    name: "Bunda Lanny (Adik Jela & Adik Laje)",
    role: "8 & 9 Tahun (Free Trial Coding Scratch)",
    rating: 5,
    quote:
      "Trima kasih nefer lab trial nya, trial nya awal² mungkin masih anak'ku agak bingung, tetapi setelah mengikuti dan memperhatikan kembali sedikit² sudah mulai paham tentang coding kids ini.🙏",
    track: "junior",
    date: "2026-12",
  },
  {
    id: "kusuma-developer-track",
    name: "Kusuma",
    role: "18 Tahun (Web & Back-End)",
    rating: 5,
    quote:
      "Selama mengikuti mentoring dari awal, saya mendapatkan banyak wawasan baru terutama di bidang Web & Back-End. Materi yang diberikan kakak mentor juga terstruktur dan relevan dengan praktik pemrograman saat ini. Ilmu tanpa penerapan itu rugi, karena metode belajar terbaik memang langsung praktik (learning by doing)!",
    track: "developer",
    date: "2026-01",
  },
  {
    id: "athar-junior-track",
    name: "Athar",
    role: "9 Tahun (MakeCode Arcade & Python EduBlocks)",
    rating: 5,
    quote:
      "Seru bangeet! Dalam 4 sesi berhasil bikin game mobil balap di MakeCode Arcade, lalu lanjut belajar dasar Python (import, variabel, tipe data, input/output, for loop, random, sampai logika if-elif-else) lewat EduBlocks.",    track: "junior",
    date: "2026-12",
  },
  {
    id: "william-developer-track",
    name: "William",
    role: "18 Tahun (Fullstack & Web Dev)",
    rating: 5,
    quote:
      "Nefer Lab ngasih wadah belajar yang pas banget buat pemula yang mau mulai terjun ke dunia programming & development. Di kelasnya juga ada sesi hands-on praktik langsung serta sesi diskusi sama kakak mentor yang bikin materi jauh lebih mudah dipahami. Tiada kata terlambat untuk mulai belajar hal baru!",
    track: "developer",
    date: "2026-02",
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
