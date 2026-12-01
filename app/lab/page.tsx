import type { Metadata } from "next";

import { LabFooter } from "@/components/lab/LabFooter";
import { LabHero } from "@/components/lab/LabHero";
import { LabPackages } from "@/components/lab/LabPackages";
import { LabProgram } from "@/components/lab/LabProgram";
import { LabProvider } from "@/components/lab/LabProvider";
import { LabRegister } from "@/components/lab/LabRegister";
import { LabTestimony } from "@/components/lab/LabTestimony";

const title = "Nefer Lab: Online Coding Mentorship";
const description =
  "Kelas coding online untuk anak, remaja, hingga mahasiswa. 80% praktik langsung, mulai dari sesi perkenalan gratis setiap tanggal 20.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/lab" },
  openGraph: { title, description, type: "website", url: "/lab" },
};

export default function LabPage() {
  return (
    <LabProvider>
      <main id="main">
        <LabHero />
        <LabProgram />
        <LabPackages />
        <LabTestimony />
        <LabRegister />
      </main>
      <LabFooter />
    </LabProvider>
  );
}
