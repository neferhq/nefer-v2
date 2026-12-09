import type { Accent } from "@/lib/palette";

export const lab = {
  name: "Nefer Lab",
  whatsapp: "6285196957554",
  whatsappDisplay: "+62 851-9695-7554",
  handbookUrl: "https://drive.google.com/file/d/1SGmgGJ9W3rH1D8MmE_SjjCqKod7zmyIo/view",
  badge: "Online Coding Mentorship Program",
  trial: { day: 20, hour: 19, label: "19.00 – 19.30 WIB", quota: 5 },
} as const;

export type TrackId = "junior" | "creator" | "developer" | "custom";

export interface Track {
  id: TrackId;
  tab: string;
  name: string;
  level: string;
  age: string;
  accent: Accent;
  summary: string;
  tools: string[];
  milestones: string[];
  formLabel: string;
}

export const tracks: Track[] = [
  {
    id: "junior",
    tab: "Junior",
    name: "Junior Track",
    level: "SD",
    age: "Usia 7–11 tahun",
    accent: "emerald",
    summary: "Belajar logika pemrograman lewat blok visual, tanpa syntax yang rumit.",
    tools: ["Scratch (MIT)", "Minecraft MakeCode"],
    milestones: [
      "Animasi interaktif pertama",
      "Game Catch the Fruit atau Maze Runner",
      "Showcase game 2D lengkap di sesi ke-12",
    ],
    formLabel: "Junior Track (SD)",
  },
  {
    id: "creator",
    tab: "Creator",
    name: "Creator Track",
    level: "SMP",
    age: "Usia 12–14 tahun",
    accent: "blue",
    summary: "Naik dari logika visual ke text scripting dan mekanik game.",
    tools: ["Python (Turtle, Pygame Zero)", "Roblox Studio (Lua)"],
    milestones: [
      "Generator pola geometri",
      "Hangman atau Mini ATM",
      "Game arcade 2D: Snake atau Dodge the Asteroids",
    ],
    formLabel: "Creator Track (SMP)",
  },
  {
    id: "developer",
    tab: "Developer",
    name: "Developer Track",
    level: "SMA",
    age: "Usia 15–18 tahun",
    accent: "violet",
    summary: "Proyek coding dunia nyata untuk lomba teknologi dan persiapan jurusan IT.",
    tools: ["HTML5", "CSS3", "JavaScript (API fetch)", "Node.js / Python"],
    milestones: [
      "Web portfolio yang sudah ter-deploy",
      "Web app Weather atau Anime API",
      "Bot Discord atau Telegram yang berfungsi",
    ],
    formLabel: "Developer Track (SMA)",
  },
  {
    id: "custom",
    tab: "Custom 18+",
    name: "Custom Private Track",
    level: "Mahasiswa & Umum",
    age: "Usia 18+",
    accent: "crimson",
    summary:
      "Mentoring 1-on-1 yang disusun dari kebutuhanmu: Fullstack Web Development, Backend, atau UI/UX Design.",
    tools: ["Fullstack Web Development", "Backend", "UI/UX Design"],
    milestones: [],
    formLabel: "Custom 18+ (Web / UI-UX / Backend)",
  },
];

export const trackById = Object.fromEntries(tracks.map((t) => [t.id, t])) as Record<TrackId, Track>;

export type PackageId = "trial" | "private" | "semi" | "adult" | "private-60" | "private-90" | "semi-60" | "semi-90";

export interface LabPackage {
  id: PackageId;
  name: string;
  audience: string;
  accent: Accent;
  price: string;
  priceUnit?: string;
  perSession?: string;
  normalPrice?: string;
  badge?: string;
  highlight?: boolean;
  points: string[];
  cta: string;
  formLabel: string;
  disabled?: boolean;
  closedNote?: string;
}

export const packages: LabPackage[] = [
  {
    id: "trial",
    name: "Trial Session",
    audience: "Free trial",
    accent: "emerald",
    price: "Gratis",
    badge: "Ditutup sementara",
    disabled: true,
    closedNote: "Dibuka lagi Februari 2027",
    points: [
      `Setiap tanggal ${lab.trial.day}, pukul ${lab.trial.label}`,
      `Kuota terbatas: ${lab.trial.quota} peserta`,
      "Durasi 30 menit online via Google Meet",
      "Cocok untuk menguji minat & kecocokan anak sebelum ambil kelas rutin",
    ],
    cta: "Pendaftaran ditutup",
    formLabel: "Free Trial Tgl 20 - Gratis",
  },
  {
    id: "private-60",
    name: "Private 60 Menit",
    audience: "1-on-1",
    accent: "violet",
    price: "Rp 260.000",
    priceUnit: "/ 4 sesi",
    perSession: "Rp 65.000 per sesi",
    points: [
      "60 menit/sesi online",
      "Kurikulum, materi, dan tempo 100% mengikuti kecepatan belajar anak",
      "Progress report tertulis setiap selesai sesi",
    ],
    cta: "Daftar sekarang",
    formLabel: "Paket Privat 1-on-1 (60 Menit)",
  },
  {
    id: "private-90",
    name: "Private 90 Menit",
    audience: "1-on-1",
    accent: "violet",
    price: "Rp 360.000",
    priceUnit: "/ 4 sesi",
    perSession: "Rp 90.000 per sesi",
    normalPrice: "Rp 380.000",
    badge: "Founding Student Promo",
    highlight: true,
    points: [
      "Promo terbatas 3 murid pertama (hemat Rp 20.000 dari harga normal)",
      "90 menit/sesi online",
      "Kurikulum, materi, dan tempo 100% mengikuti kecepatan belajar anak",
    ],
    cta: "Ambil promo",
    formLabel: "Paket Privat 1-on-1 (90 Menit)",
  },
  {
    id: "semi-60",
    name: "Semi-Private 60 Menit",
    audience: "Min. 3 anak",
    accent: "blue",
    price: "Rp 180.000",
    priceUnit: "/ anak, 4 sesi",
    perSession: "Rp 45.000 per sesi",
    points: [
      "60 menit/sesi online (minimal 3 anak)",
      "Usia & level materi disetarakan agar seluruh peserta mengikuti",
      "Jadwal fleksibel & bisa request hari bersama kelompok",
    ],
    cta: "Daftar grup",
    formLabel: "Paket Semi-Privat 60 Menit (Min. 3 Anak)",
  },
  {
    id: "semi-90",
    name: "Semi-Private 90 Menit",
    audience: "Min. 3 anak",
    accent: "blue",
    price: "Rp 276.000",
    priceUnit: "/ anak, 4 sesi",
    perSession: "Rp 69.000 per sesi",
    normalPrice: "Rp 300.000",
    badge: "Promo Ajak 2 Teman",
    points: [
      "90 menit/sesi online (minimal 3 anak)",
      "Usia & level materi disetarakan agar seluruh peserta mengikuti",
      "Jadwal fleksibel & bisa request hari bersama kelompok",
    ],
    cta: "Ambil promo grup",
    formLabel: "Paket Semi-Privat 90 Menit (Min. 3 Anak)",
  },
  {
    id: "adult",
    name: "18+ y.o Package",
    audience: "Mahasiswa dan umum",
    accent: "crimson",
    price: "Sesuai kebutuhan",
    points: [
      "Tersedia format 1-on-1 maupun semi-private sesuai target belajar",
      "Cocok untuk belajar dari nol, tugas kuliah, atau bangun portofolio",
      "Metode hands-on langsung, diskusi arsitektur, dan code review",
    ],
    cta: "Konsultasi dulu",
    formLabel: "Paket Khusus 18+",
  },
];

export const packageById = Object.fromEntries(packages.map((p) => [p.id, p])) as Record<
  PackageId,
  LabPackage
>;

export const classRules = [
  { icon: "video", text: "Online via Zoom / Google Meet" },
  { icon: "laptop", text: "Wajib Laptop/PC dengan kamera dan mic" },
  { icon: "calendar", text: "Jadwal fleksibel Senin–Minggu, 18.30–21.00 WIB" },
  { icon: "reschedule", text: "Reschedule maksimal H-1" },
  { icon: "timer", text: "Toleransi keterlambatan 15 menit" },
] as const;

export const JENJANG = ["SD", "SMP", "SMA", "Mahasiswa & Umum"] as const;
export const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"] as const;
export const JAM = ["18.30", "19.00", "19.30", "20.00", "20.30"] as const;

export const JENJANG_TO_TRACK: Record<(typeof JENJANG)[number], TrackId> = {
  SD: "junior",
  SMP: "creator",
  SMA: "developer",
  "Mahasiswa & Umum": "custom",
};

export interface RegistrationValues {
  namaPeserta: string;
  namaOrtu: string;
  usiaJenjang: string;
  usia: string;
  track: string;
  paket: string;
  hari: string;
  jam: string;
  catatan: string;
}

export type RegistrationErrors = Partial<Record<keyof RegistrationValues, string>>;

export const EMPTY_VALUES: RegistrationValues = {
  namaPeserta: "",
  namaOrtu: "",
  usiaJenjang: "",
  usia: "",
  track: "",
  paket: "",
  hari: "",
  jam: "",
  catatan: "",
};

export const LIMITS = { nama: 80, catatan: 500 } as const;

export function isTrialPackage(paket: string) {
  return paket === packageById.trial.formLabel;
}

function oneLine(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function validate(v: RegistrationValues): RegistrationErrors {
  const errors: RegistrationErrors = {};
  const nama = oneLine(v.namaPeserta);

  if (nama.length < 2) errors.namaPeserta = "Tulis nama lengkap peserta (minimal 2 huruf).";
  else if (nama.length > LIMITS.nama) errors.namaPeserta = `Maksimal ${LIMITS.nama} karakter.`;
  const namaOrtu = v.namaOrtu.trim();
    if (namaOrtu.length > LIMITS.nama) {
      errors.namaOrtu = `Maksimal ${LIMITS.nama} karakter.`;
    }
  
  if (!v.usiaJenjang) errors.usiaJenjang = "Pilih jenjang peserta.";

  if (v.usia) {
    const age = Number(v.usia);
    if (!Number.isInteger(age) || age < 5 || age > 80) errors.usia = "Isi usia Peserta";
  }

  if (!v.track) errors.track = "Pilih track belajar.";
  if (!v.paket) errors.paket = "Pilih paket.";

  if (!isTrialPackage(v.paket)) {
    if (!v.hari) errors.hari = "Pilih hari.";
    if (!v.jam) errors.jam = "Pilih jam mulai.";
  }

  if (v.catatan.trim().length > LIMITS.catatan) {
    errors.catatan = `Maksimal ${LIMITS.catatan} karakter.`;
  }
  return errors;
}

export function nextTrialDate(now: Date = new Date()): Date {
  const date = new Date(now.getFullYear(), now.getMonth(), lab.trial.day);
  const slotStart = new Date(now.getFullYear(), now.getMonth(), lab.trial.day, lab.trial.hour, 30);
  if (now >= slotStart) date.setMonth(date.getMonth() + 1);
  return date;
}

export function formatDateId(date: Date) {
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(
    date,
  );
}

export function buildSchedule(v: RegistrationValues, now: Date = new Date()) {
  if (isTrialPackage(v.paket)) {
    return `Tanggal ${formatDateId(nextTrialDate(now))}, pukul ${lab.trial.label}`;
  }
  return `${v.hari}, pukul ${v.jam} WIB`;
}

export function buildMessage(v: RegistrationValues, now: Date = new Date()) {
  const jenjang = v.usia ? `${v.usiaJenjang} (${Number(v.usia)} tahun)` : v.usiaJenjang;
  const catatan = v.catatan.trim();
    const namaOrtuLine = v.namaOrtu.trim()
      ? `Nama Orang Tua/Wali: ${v.namaOrtu.trim()}\n`
      : "";

  return [
    "Halo Admin Nefer Lab! Saya ingin mendaftar program coding mentorship:",
    "",
    `• Nama Peserta: ${oneLine(v.namaPeserta)}`,
    namaOrtuLine,    
    `• Usia / Jenjang: ${jenjang}`,
    `• Pilihan Track: ${v.track}`,
    `• Pilihan Paket: ${v.paket}`,
    `• Preferensi Jadwal: ${buildSchedule(v, now)}`,
    `• Catatan: ${catatan || "-"}`,
    "",
    "Mohon info langkah selanjutnya ya. Terima kasih!",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${lab.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const whatsappChatUrl = `https://wa.me/${lab.whatsapp}`;
