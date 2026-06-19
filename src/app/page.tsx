import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Clients from "@/components/Clients";
import Options from "@/components/Options";
import RecentWork from "@/components/RecentWork";
import Faq from "@/components/Faq/Faq";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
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
