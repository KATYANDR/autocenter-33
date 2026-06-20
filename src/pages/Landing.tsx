import { Hero } from "../components/Hero.tsx";
import { Ribbon } from "../components/Ribbon.tsx";
import { Catalog } from "../components/Catalog.tsx";
import { About } from "../components/About.tsx";
import { Services } from "../components/Services.tsx";
import { Contact } from "../components/Contact.tsx";
import { CtaBand } from "../components/CtaBand.tsx";

export function Landing() {
  return (
    <>
      <Hero />
      <Ribbon />
      <Catalog />
      <About />
      <Services />
      <Contact />
      <CtaBand />
    </>
  );
}
