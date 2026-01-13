// import AboutProject from "@/src/components/About/AboutProject";
import AboutGrp from "@/src/components/AboutGroup/AboutGrp";
import Amenities from "@/src/components/Amenities/Amenities";
import Connectivity from "@/src/components/Connectivity/Connectivity";
import ContactForm from "@/src/components/Contact/Contact";
import Floor from "@/src/components/Floor Plan/Floor";
import Footer from "@/src/components/Footer/Footer";
import Gallery from "@/src/components/Gallery/Gallery";
import Hero from "@/src/components/Hero/Hero";
import OverView from "@/src/components/Overview/OverView";
import Pricing from "@/src/components/Pricing/Pricing";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <OverView />
      {/* <AboutProject /> */}
      <Pricing />
      <Gallery />
      <Floor />
      <Amenities />
      <Connectivity />
      <AboutGrp />
      <ContactForm />
      <Footer />
    </>
  );
}
