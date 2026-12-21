import Smooth from "@/components/Smooth";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Statement from "@/components/Statement";
import Services from "@/components/Services";
import LookBook from "@/components/LookBook";
import Founder from "@/components/Founder";
import Visit from "@/components/Visit";
import Instagram from "@/components/Instagram";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <Smooth>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Statement />
        <Services />
        <LookBook />
        <Founder />
        <Visit />
        <Instagram />
      </main>
      <Footer />
      <Cursor />
    </Smooth>
  );
}
