import { Button } from "@/components/ui/button";
import { ChevronDown, MapPin, Calendar, Users } from "lucide-react";
import villaHero from "@/assets/villa-hero.jpg";

export const VillaHero = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0">
        <img
          src={villaHero}
          alt="Leknin House - Luxury Villa in Sri Lanka"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-4 pt-16 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 flex items-center justify-center gap-2 text-white/90">
            <MapPin className="h-5 w-5" />
            <span className="font-inter text-sm tracking-wide">Southern Sri Lanka</span>
          </div>
          
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Leknin House
          </h1>
          
          <p className="font-inter text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Where Santorini elegance meets tropical paradise. Your private luxury retreat awaits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="luxury" size="lg" className="font-inter font-medium">
              <Calendar className="h-5 w-5" />
              Book Your Stay
            </Button>
            <Button variant="villa" size="lg" className="font-inter font-medium">
              <Users className="h-5 w-5" />
              Virtual Tour
            </Button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 text-white/80 font-inter text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span>Private Pool</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span>Beach Access</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span>Chef Service</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <ChevronDown className="h-8 w-8 text-white/70" />
        </div>
      </div>
    </section>
  );
};