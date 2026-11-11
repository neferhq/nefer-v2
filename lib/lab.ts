import type { Accent } from "@/lib/palette";

/* -------------------------------------------------------------------------- */
/*  Nefer Lab: content and registration logic                                  */
/*  Everything editable lives here. Components stay free of hard-coded copy.   */
/* -------------------------------------------------------------------------- */

export const lab = {
  name: "Nefer Lab",
  /** International format, digits only (no +, spaces or dashes). */
  whatsapp: "6285196957554",
  whatsappDisplay: "+62 851-9695-7554",
  /** Put the file at public/Nefer-Lab-Handbook.pdf */
  handbookUrl: "https://drive.google.com/file/d/1iv2N8Dv02mY0ZHA3zkbrII1YTsrbjsCk/view",
  badge: "Online Coding Mentorship Program",
  trial: { day: 20, hour: 19, label: "19.00 – 19.30 WIB", quota: 5 },
} as const;

/* ------------------------------- Tracks ----------------------------------- */

export type TrackId = "junior" | "creator" | "developer" | "custom";

export interface Track {
  id: TrackId;
  /** Short tab label. */
  tab: string;
  name: string;
  level: string;
  age: string;
  accent: Accent;
  summary: string;
  tools: string[];
  /** Ordered milestones. Empty means the roadmap is built together after a consultation. */
  milestones: string[];
  /** Exact label stored in the registration form and sent to WhatsApp. */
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

/* ------------------------------- Packages --------------------------------- */

export type PackageId = "trial" | "private" | "semi" | "adult";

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
  /** Exact label stored in the registration form and sent to WhatsApp. */
  formLabel: string;
}

export const packages: LabPackage[] = [
  {
    id: "trial",
    name: "Trial Session",
    audience: "Free trial",
    accent: "emerald",
    price: "Gratis",
    points: [
      `Setiap tanggal ${lab.trial.day}, pukul ${lab.trial.label}`,
      `Kuota terbatas: ${lab.trial.quota} peserta per bulan`,
      "Membuat 1 mini-game interaktif tanpa instalasi berat",
    ],
    cta: "Daftar sesi gratis",
    formLabel: "Free Trial Tgl 20 - Gratis",
  },
  {
    id: "private",
    name: "Private Package",
    audience: "1-on-1",
    accent: "violet",
    price: "Rp 360.000",
    priceUnit: "/ 4 sesi",
    perSession: "Rp 90.000 per sesi",
    normalPrice: "Rp 400.000",
    badge: "Founding Student Promo",
    highlight: true,
    points: [
      "Promo untuk 3 murid pertama",
      "Kurikulum 100% mengikuti kecepatan belajar murid",
    ],
    cta: "Ambil promo",
    formLabel: "Paket Privat 1-on-1",
  },
  {
    id: "semi",
    name: "Semi-Private Package",
    audience: "2–3 anak",
    accent: "blue",
    price: "Rp 260.000",
    priceUnit: "/ anak, 4 sesi",
    perSession: "Rp 65.000 per sesi",
    points: ["Cocok untuk belajar bareng saudara atau teman sekolah"],
    cta: "Pilih paket ini",
    formLabel: "Paket Semi-Privat 2-3 Anak",
  },
  {
    id: "adult",
    name: "18+ y.o Package",
    audience: "Mahasiswa dan umum",
    accent: "crimson",
    price: "Sesuai kebutuhan",
    points: [
      "Topik: Web Dev, UI/UX, atau Backend",
      "Materi, durasi, dan biaya disesuaikan lewat konsultasi Admin",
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

/* ---------------------------- Form options -------------------------------- */

export const JENJANG = ["SD", "SMP", "SMA", "Mahasiswa & Umum"] as const;
export const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"] as const;
export const JAM = ["18.30", "19.00", "19.30", "20.00", "20.30"] as const;

/** Suggested track for each level, used until the person picks a track themselves. */
export const JENJANG_TO_TRACK: Record<(typeof JENJANG)[number], TrackId> = {
  SD: "junior",
  SMP: "creator",
  SMA: "developer",
  "Mahasiswa & Umum": "custom",
};

/* ------------------------- Registration + WhatsApp ------------------------- */

export interface RegistrationValues {
  namaPeserta: string;
  usiaJenjang: string;
  /** Optional exact age in years, appended to the level when given. */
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

/** Collapse whitespace and line breaks so a single-line field stays on one line in WhatsApp. */
function oneLine(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function validate(v: RegistrationValues): RegistrationErrors {
  const errors: RegistrationErrors = {};
  const nama = oneLine(v.namaPeserta);

  if (nama.length < 2) errors.namaPeserta = "Tulis nama lengkap peserta (minimal 2 huruf).";
  else if (nama.length > LIMITS.nama) errors.namaPeserta = `Maksimal ${LIMITS.nama} karakter.`;

  if (!v.usiaJenjang) errors.usiaJenjang = "Pilih jenjang peserta.";

  if (v.usia) {
    const age = Number(v.usia);
    if (!Number.isInteger(age) || age < 5 || age > 80) errors.usia = "Isi usia Peserta";
  }

  if (!v.track) errors.track = "Pilih track belajar.";
  if (!v.paket) errors.paket = "Pilih paket.";

  // The free trial has a fixed slot, so the schedule fields only matter for other packages.
  if (!isTrialPackage(v.paket)) {
    if (!v.hari) errors.hari = "Pilih hari.";
    if (!v.jam) errors.jam = "Pilih jam mulai.";
  }

  if (v.catatan.trim().length > LIMITS.catatan) {
    errors.catatan = `Maksimal ${LIMITS.catatan} karakter.`;
  }
  return errors;
}

/** The next free-trial date (the 20th). Rolls to next month once this month's slot has started. */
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

  return [
    "Halo Admin Nefer Lab! Saya ingin mendaftar program coding mentorship:",
    "",
    `• Nama Peserta: ${oneLine(v.namaPeserta)}`,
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

/** Plain chat link with no prefilled text, for "talk to Admin first". */
export const whatsappChatUrl = `https://wa.me/${lab.whatsapp}`;
