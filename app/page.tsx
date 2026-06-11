import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Services } from "@/components/Services";
import { Coverage } from "@/components/Coverage";
import { WhyUs } from "@/components/WhyUs";
import { Fleet } from "@/components/Fleet";
import { Paquetes } from "@/components/Paquetes";
import { Testimonios } from "@/components/Testimonios";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <Header overlay />
      <main id="main">
        <Hero />
        <Clients />
        <Services />
        <Coverage />
        <WhyUs />
        <Fleet />
        <Paquetes />
        <Testimonios />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
