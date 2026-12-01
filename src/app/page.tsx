import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { SocialWork } from "@/components/sections/SocialWork";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only z-[60] bg-magenta-deep px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Expertise />
        <SocialWork />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
