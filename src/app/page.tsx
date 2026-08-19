import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Methodology from "@/components/Methodology";
import Results from "@/components/Results";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Proofs from "@/components/Proofs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Results />
        <Methodology />
        <Proofs />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
