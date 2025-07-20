import { VillaNavigation } from "@/components/VillaNavigation";
import { VillaHero } from "@/components/VillaHero";
import { VillaRankings } from "@/components/VillaRankings";
import { VillaAbout } from "@/components/VillaAbout";
import { VillaGallery } from "@/components/VillaGallery";
import { WhyStayHere } from "@/components/WhyStayHere";
import { VillaTestimonials } from "@/components/VillaTestimonials";
import { LocalAttractions } from "@/components/LocalAttractions";
import { VillaLocation } from "@/components/VillaLocation";
import { VillaBooking } from "@/components/VillaBooking";
import { VillaFooter } from "@/components/VillaFooter";

const Index = () => {
  return (
    <div className="min-h-screen">
      <VillaNavigation />
      <main className="relative z-0 overflow-x-hidden">
        <section id="home">
          <VillaHero />
        </section>
        <section id="rankings">
          <VillaRankings />
        </section>
        <section id="about">
          <VillaAbout />
        </section>
        <section id="gallery">
          <VillaGallery />
        </section>
        <section id="amenities">
          <WhyStayHere />
        </section>
        <section id="testimonials">
          <VillaTestimonials />
        </section>
        <section id="activities">
          <LocalAttractions />
        </section>
        <section id="location">
          <VillaLocation />
        </section>
        <section id="contact">
          <VillaBooking />
        </section>
      </main>
      <VillaFooter />
    </div>
  );
};

export default Index;