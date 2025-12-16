import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/Hero";
import { Navigation } from "./components/Navigation";
import { ServicesSection } from "./components/ServiceSection";
import { WhyChooseSection } from "./components/WhyChooseUs";

const App = () => {
  return (
    <div className="bg-slate-50 text-slate-600 antialiased">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <WhyChooseSection />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default App;
