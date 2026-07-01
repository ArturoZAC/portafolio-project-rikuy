import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Process } from "./components/Process";
import { Offers } from "./components/Offers";
import { Packages } from "./components/Packages";
import { WhyUs } from "./components/WhyUs";
import { FAQ } from "./components/FAQ";
import { ContactCta } from "./components/ContactCta";

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Process />
      <Offers />
      <Packages />
      <WhyUs />
      <FAQ />
      <ContactCta />
    </>
  );
}
