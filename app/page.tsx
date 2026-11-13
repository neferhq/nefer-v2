import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Header } from "@/components/layout/Header";
import { Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Services />
      </main>
      <Footer />
    </>
  );
}
