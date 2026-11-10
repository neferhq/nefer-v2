"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Copy, MessageCircle, Pencil } from "lucide-react";

import { useLab } from "@/components/lab/LabProvider";
import { Button } from "@/components/ui/Button";
import { copyToClipboard } from "@/lib/clipboard";
import {
  EMPTY_VALUES,
  HARI,
  JAM,
  JENJANG,
  JENJANG_TO_TRACK,
  LIMITS,
  buildMessage,
  buildWhatsAppUrl,
  formatDateId,
  isTrialPackage,
  lab,
  nextTrialDate,
  packageById,
  packages,
  trackById,
  tracks,
  validate,
  type RegistrationValues,
} from "@/lib/lab";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Order used to find the first invalid field to focus. */
const FIELD_ORDER: (keyof RegistrationValues)[] = [
  "namaPeserta",
  "usiaJenjang",
  "usia",
  "track",
  "paket",
  "hari",
  "jam",
  "catatan",
];

const fieldId = (name: keyof RegistrationValues) => `lab-${name}`;

const INPUT =
  "h-12 w-full rounded-xl border bg-white/60 px-4 text-[15px] text-ink placeholder:text-slate-400 transition-colors dark:bg-white/[0.04] dark:text-slate-100 dark:placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-50";

const inputBorder = (invalid: boolean) =>
  invalid
    ? "border-brand-crimson"
    : "border-slate-900/10 hover:border-slate-900/25 focus:border-brand-violet dark:border-white/10 dark:hover:border-white/25 dark:focus:border-brand-violet";

interface Sent {
  message: string;
  url: string;
}

export function RegistrationForm() {
  const { preset } = useLab();

  const [values, setValues] = useState<RegistrationValues>(EMPTY_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof RegistrationValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);
  const [copied, setCopied] = useState(false);
  const [trialDate, setTrialDate] = useState<string | null>(null);

  // Once the person picks a track themselves, stop auto-suggesting one from the level.
  const trackLocked = useRef(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const errors = useMemo(() => validate(values), [values]);
  const trial = isTrialPackage(values.paket);

  // The date depends on the visitor's clock, so it is computed after mount to avoid a hydration mismatch.
  useEffect(() => {
    setTrialDate(formatDateId(nextTrialDate()));
    return () => clearTimeout(copyTimer.current);
  }, []);

  // Apply a track or package chosen from the cards above.
  useEffect(() => {
    if (preset.nonce === 0) return;
    setSent(null);
    setValues((prev) => ({
      ...prev,
      track: preset.track ? trackById[preset.track].formLabel : prev.track,
      paket: preset.paket ? packageById[preset.paket].formLabel : prev.paket,
    }));
    if (preset.track) trackLocked.current = true;
  }, [preset]);

  const set = <K extends keyof RegistrationValues>(key: K, value: RegistrationValues[K]) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "usiaJenjang" && !trackLocked.current) {
        const suggested = JENJANG_TO_TRACK[value as (typeof JENJANG)[number]];
        if (suggested) next.track = trackById[suggested].formLabel;
      }
      if (key === "track") trackLocked.current = true;
      return next;
    });
  };

  const bind = (key: keyof RegistrationValues) => ({
    id: fieldId(key),
    value: values[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      set(key, e.target.value),
    onBlur: () => setTouched((t) => ({ ...t, [key]: true })),
  });

  const errorOf = (key: keyof RegistrationValues) =>
    submitted || touched[key] ? errors[key] : undefined;

  const aria = (key: keyof RegistrationValues, hasHint = false) => {
    const error = errorOf(key);
    return {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error
        ? `${fieldId(key)}-error`
        : hasHint
          ? `${fieldId(key)}-hint`
          : undefined,
    } as const;
  };

  /** Returns true when the form is valid; otherwise reveals errors and focuses the first one. */
  const ensureValid = () => {
    setSubmitted(true);
    const first = FIELD_ORDER.find((k) => errors[k]);
    if (!first) return true;
    document.getElementById(fieldId(first))?.focus();
    return false;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ensureValid()) return;

    const message = buildMessage(values);
    const url = buildWhatsAppUrl(message);
    // `noopener` means window.open always returns null, so a blocked popup can't be detected here.
    // The confirmation state below therefore always offers a manual "Buka WhatsApp" link.
    window.open(url, "_blank", "noopener,noreferrer");
    setSent({ message, url });
  };

  const copy = async (text: string) => {
    const ok = await copyToClipboard(text);
    if (!ok) return;
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 2400);
  };

  const onCopyClick = () => {
    if (ensureValid()) void copy(buildMessage(values));
  };

  const reset = () => {
    setSent(null);
    setCopied(false);
  };

  return (
    <div className="glass relative overflow-hidden rounded-[1.75rem] p-5 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <SentPanel
              sent={sent}
              copied={copied}
              onCopy={() => copy(sent.message)}
              onEdit={reset}
            />
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="space-y-5"
            aria-label="Form pendaftaran Nefer Lab"
          >
            <Field id={fieldId("namaPeserta")} label="Nama lengkap peserta" error={errorOf("namaPeserta")}>
              <input
                {...bind("namaPeserta")}
                {...aria("namaPeserta")}
                type="text"
                autoComplete="name"
                maxLength={LIMITS.nama}
                placeholder="Nama murid atau pendaftar"
                className={cn(INPUT, inputBorder(!!errorOf("namaPeserta")))}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-[1fr_9rem]">
              <Field id={fieldId("usiaJenjang")} label="Jenjang" error={errorOf("usiaJenjang")}>
                <Select
                  {...bind("usiaJenjang")}
                  {...aria("usiaJenjang")}
                  placeholder="Pilih jenjang"
                  options={JENJANG.map((j) => ({ value: j, label: j }))}
                  invalid={!!errorOf("usiaJenjang")}
                />
              </Field>
              <Field id={fieldId("usia")} label="Usia" optional error={errorOf("usia")}>
                <input
                  {...bind("usia")}
                  {...aria("usia")}
                  type="number"
                  inputMode="numeric"
                  min={5}
                  max={80}
                  placeholder="Tahun"
                  className={cn(INPUT, inputBorder(!!errorOf("usia")))}
                />
              </Field>
            </div>

            <Field
              id={fieldId("track")}
              label="Pilihan track"
              error={errorOf("track")}
              hint="Otomatis disarankan dari jenjang. Kamu bisa menggantinya."
            >
              <Select
                {...bind("track")}
                {...aria("track", true)}
                placeholder="Pilih track belajar"
                options={tracks.map((t) => ({ value: t.formLabel, label: t.formLabel }))}
                invalid={!!errorOf("track")}
              />
            </Field>

            <Field id={fieldId("paket")} label="Pilihan paket" error={errorOf("paket")}>
              <Select
                {...bind("paket")}
                {...aria("paket")}
                placeholder="Pilih paket"
                options={packages.map((p) => ({ value: p.formLabel, label: p.formLabel }))}
                invalid={!!errorOf("paket")}
              />
            </Field>

            <fieldset className="space-y-3">
              <legend className="mb-2 text-sm font-medium">Preferensi jadwal (WIB)</legend>
              {trial ? (
                <p className="rounded-xl border border-brand-emerald/30 bg-brand-emerald/10 px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                  Sesi gratis punya jadwal tetap:{" "}
                  <strong className="font-semibold">
                    {trialDate ? `${trialDate}, ` : `tanggal ${lab.trial.day}, `}
                    {lab.trial.label}
                  </strong>
                  . Tidak perlu memilih hari dan jam.
                </p>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id={fieldId("hari")} label="Hari" srLabel error={errorOf("hari")}>
                    <Select
                      {...bind("hari")}
                      {...aria("hari")}
                      placeholder="Pilih hari"
                      options={HARI.map((h) => ({ value: h, label: h }))}
                      invalid={!!errorOf("hari")}
                    />
                  </Field>
                  <Field id={fieldId("jam")} label="Jam mulai" srLabel error={errorOf("jam")}>
                    <Select
                      {...bind("jam")}
                      {...aria("jam")}
                      placeholder="Pilih jam mulai"
                      options={JAM.map((j) => ({ value: j, label: `${j} WIB` }))}
                      invalid={!!errorOf("jam")}
                    />
                  </Field>
                  <p className="text-xs text-slate-500 sm:col-span-2">
                    Kelas berjalan Senin–Minggu, 18.30–21.00 WIB. Jadwal final dikonfirmasi Admin.
                  </p>
                </div>
              )}
            </fieldset>

            <Field
              id={fieldId("catatan")}
              label="Catatan"
              optional
              error={errorOf("catatan")}
              hint="Pengalaman coding sebelumnya, atau game dan aplikasi yang ingin dibuat."
            >
              <textarea
                {...bind("catatan")}
                {...aria("catatan", true)}
                rows={4}
                maxLength={LIMITS.catatan}
                placeholder="Contoh: sudah pernah coba Scratch, ingin membuat game seperti Minecraft."
                className={cn(INPUT, "h-auto resize-y py-3 leading-relaxed", inputBorder(!!errorOf("catatan")))}
              />
              <p className="mt-1.5 text-right text-xs tabular-nums text-slate-500">
                {values.catatan.length}/{LIMITS.catatan}
              </p>
            </Field>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" size="lg" wrapperClassName="w-full sm:w-auto">
                <MessageCircle className="size-[18px]" aria-hidden="true" />
                Daftar via WhatsApp
              </Button>
              <Button type="button" variant="secondary" size="lg" wrapperClassName="w-full sm:w-auto" onClick={onCopyClick}>
                {copied ? (
                  <Check className="size-[18px] text-brand-emerald" aria-hidden="true" />
                ) : (
                  <Copy className="size-[18px]" aria-hidden="true" />
                )}
                {copied ? "Tersalin" : "Salin Format Pendaftaran"}
              </Button>
            </div>

            <p className="text-xs leading-relaxed text-slate-500">
              WhatsApp akan terbuka di tab baru dengan pesan yang sudah terisi. Pendaftaran baru
              terkirim setelah kamu menekan tombol Kirim di sana.
            </p>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Format pendaftaran tersalin ke clipboard" : ""}
            </span>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function SentPanel({
  sent,
  copied,
  onCopy,
  onEdit,
}: {
  sent: Sent;
  copied: boolean;
  onCopy: () => void;
  onEdit: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-emerald/15 text-brand-emerald"
        >
          <Check className="size-5" strokeWidth={3} />
        </span>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">
            Pesan pendaftaran sudah siap
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
            WhatsApp seharusnya terbuka di tab baru. Satu langkah lagi: tekan <strong>Kirim</strong>{" "}
            di sana. Kalau tab tidak terbuka, pakai tombol di bawah.
          </p>
        </div>
      </div>

      <pre
        tabIndex={0}
        aria-label="Isi pesan pendaftaran"
        className="max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl border border-slate-900/10 bg-white/50 p-4 font-sans text-sm leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
      >
        {sent.message}
      </pre>

      <div className="flex flex-wrap items-center gap-3">
        <Button href={sent.url} size="lg" wrapperClassName="w-full sm:w-auto">
          <MessageCircle className="size-[18px]" aria-hidden="true" />
          Buka WhatsApp
        </Button>
        <Button type="button" variant="secondary" size="lg" wrapperClassName="w-full sm:w-auto" onClick={onCopy}>
          {copied ? (
            <Check className="size-[18px] text-brand-emerald" aria-hidden="true" />
          ) : (
            <Copy className="size-[18px]" aria-hidden="true" />
          )}
          {copied ? "Tersalin" : "Salin Format Pendaftaran"}
        </Button>
        <Button type="button" variant="ghost" size="lg" wrapperClassName="w-full sm:w-auto" onClick={onEdit}>
          <Pencil className="size-4" aria-hidden="true" />
          Ubah data
        </Button>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Format pendaftaran tersalin ke clipboard" : ""}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function Field({
  id,
  label,
  optional,
  srLabel,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  /** Visually hide the label (it still names the control for screen readers). */
  srLabel?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={cn("mb-2 block text-sm font-medium", srLabel && "sr-only")}>
        {label}
        {optional && <span className="ml-1.5 font-normal text-slate-500">(opsional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  placeholder: string;
  invalid: boolean;
}

function Select({ options, placeholder, invalid, className, value, ...rest }: SelectProps) {
  return (
    <div className="relative">
      <select
        {...rest}
        value={value}
        className={cn(
          INPUT,
          inputBorder(invalid),
          "appearance-none pr-10",
          value === "" && "text-slate-400 dark:text-slate-500",
          className,
        )}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-white text-ink dark:bg-ink dark:text-slate-100">
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-500"
      />
    </div>
  );
}
