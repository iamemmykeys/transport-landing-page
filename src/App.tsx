import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import WhyChooseUs from "./sections/WhyChooseUs";
import Stats from "./sections/Stats";
import Fleet from "./sections/Fleet";
import Testimonials from "./sections/Testimonials";
import CallToAction from "./sections/CallToAction";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Stats />
      <Fleet />
      <Testimonials />
      <CallToAction />
      <Contact />
    </>
  );
}

export default App;
