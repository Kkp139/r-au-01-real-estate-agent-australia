import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Listings from "./components/Listings";
import Agents from "./components/Agents";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import AppraisalForm from "./components/AppraisalForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Listings />
      <Agents />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <AppraisalForm />
      <Footer />
    </>
  );
}
