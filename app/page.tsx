import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Expertise from "./components/Expertise";
import Software from "./components/Software";
import Dominios from "./components/Dominios";
import Metodologia from "./components/Metodologia";
import FAQ from "./components/FAQ";
import Ejemplos from "./components/Ejemplos";
import Resenas from "./components/Resenas";
import FAQStructuredData from "./components/FAQStructuredData";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <FAQStructuredData />
      <Navbar />
      <main>
        <Hero />
        <Expertise />
        <Software soloDestacados />
        <Ejemplos />
        <Dominios />
        <Metodologia />
        <Resenas />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
