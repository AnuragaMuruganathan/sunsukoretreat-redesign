import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Rooms from "@/components/Rooms";
import Dining from "@/components/Dining";
import Spa from "@/components/Spa";
import Yoga from "@/components/Yoga";
import Retreats from "@/components/Retreats";
import Experiences from "@/components/Experiences";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Viewer from "@/components/Viewer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Welcome />
        <Rooms />
        <Dining />
        <Spa />
        <Yoga />
        <Retreats />
        <Experiences />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Reveal />
      <Viewer />
    </>
  );
}
