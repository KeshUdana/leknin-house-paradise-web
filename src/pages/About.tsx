import { VillaAbout } from "@/components/VillaAbout";
import { VillaNavigation } from "@/components/VillaNavigation";
import { VillaFooter } from "@/components/VillaFooter";

const About = () => {
  return (
    <div className="min-h-screen">
      <VillaNavigation />
      <main className="relative z-0 overflow-x-hidden pt-20">
        <VillaAbout />
      </main>
      <VillaFooter />
    </div>
  );
};

export default About;