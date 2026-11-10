import { MessageCircle } from "lucide-react";

import { RegistrationForm } from "@/components/lab/RegistrationForm";
import { lab, whatsappChatUrl } from "@/lib/lab";

const steps = [
  "Isi data peserta di form.",
  "WhatsApp terbuka dengan pesan yang sudah terisi. Tekan Kirim.",
  "Admin membalas dengan langkah selanjutnya.",
];

export function LabRegister() {
  return (
    <section id="register" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] sm:text-5xl">
            Daftar ke Nefer Lab.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Tidak perlu akun. Isi form singkat, lalu lanjutkan percakapan langsung dengan Admin di
            WhatsApp.
          </p>

          <ol className="mt-8 space-y-4">
            {steps.map((step, i) => (
              <li key={step} className="flex items-start gap-4 text-slate-700 dark:text-slate-300">
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-slate-900/[0.07] text-xs font-semibold tabular-nums dark:bg-white/10"
                >
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-sm text-slate-600 dark:text-slate-400">
            Lebih suka bertanya dulu?{" "}
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 font-medium text-ink underline decoration-brand-violet decoration-2 underline-offset-4 dark:text-white"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Chat Admin di {lab.whatsappDisplay}
            </a>
          </p>
        </div>

        <div className="lg:col-span-7">
          <RegistrationForm />
        </div>
      </div>
    </section>
  );
}
