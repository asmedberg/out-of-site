import Hero from "@/components/homePage/Hero";
import Services from "@/components/homePage/Services";
import Clients from "@/components/homePage/Clients";
import Options from "@/components/homePage/Options";
import RecentWork from "@/components/homePage/RecentWork";
import Faq from "@/components/homePage/Faq";
import Contact from "@/components/homePage/Contact";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Services />
      <Clients />
      <Options />
      <RecentWork />
      <Faq />
      <Contact />
    </main>
  );
}
