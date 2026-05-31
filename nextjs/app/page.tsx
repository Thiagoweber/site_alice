import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import About from "@/components/About";
import Areas from "@/components/Areas";
import Process from "@/components/Process";
import Articles from "@/components/Articles";
import FAQ from "@/components/FAQ";
import CtaBand from "@/components/CtaBand";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import Reveals from "@/components/Reveals";

export default function Home() {
  return (
    <>
      <Reveals />
      <Nav />
      <main id="top">
        <Hero />
        <Trust />
        <About />
        <Areas />
        <Process />
        <Articles />
        <FAQ />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  );
}
