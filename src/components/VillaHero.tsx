import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, MapPin, Calendar, Users, ChevronLeft, ChevronRight } from "lucide-react";
import villaHero from "@/assets/villa-hero.jpg";
import villaPool from "@/assets/villa-pool.jpg";
import villaInterior from "@/assets/villa-interior.jpg";
import beachSunset from "@/assets/beach-sunset.jpg";
import wavesWatermark from "@/assets/waves-watermark.png";

const villaSlides = [
  {
    id: 1,
    image: villaHero,
    title: "Leknin House",
    subtitle: "Your Private Paradise",
    description: "Where Santorini elegance meets tropical paradise. Experience luxury redefined in Sri Lanka's southern coast.",
    features: ["Private Pool", "Beach Access", "Chef Service"]
  },
  {
    id: 2,
    image: villaPool,
    title: "Infinity Pool Villa",
    subtitle: "Endless Ocean Views",
    description: "Dive into luxury with our infinity pool overlooking the Indian Ocean. Pure bliss awaits.",
    features: ["Infinity Pool", "Ocean Views", "Pool Bar"]
  },
  {
    id: 3,
    image: villaInterior,
    title: "Luxury Interiors",
    subtitle: "Sophisticated Living",
    description: "Beautifully designed spaces with modern amenities and traditional Sri Lankan touches.",
    features: ["Designer Furnishing", "Air Conditioning", "Premium Linens"]
  },
  {
    id: 4,
    image: beachSunset,
    title: "Beachfront Bliss",
    subtitle: "Sunset Paradise",
    description: "Wake up to stunning sunrises and end your day with magical sunsets on pristine beaches.",
    features: ["Private Beach", "Sunset Views", "Water Sports"]
  }
];

export const VillaHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % villaSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % villaSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + villaSlides.length) % villaSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const currentVilla = villaSlides[currentSlide];

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Carousel Background */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          {villaSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200"
        aria-label="Previous villa"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200"
        aria-label="Next villa"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      {/* Watermark Overlay */}
      <div 
        className="absolute inset-0 z-5 opacity-10 bg-no-repeat bg-center bg-contain pointer-events-none"
        style={{ backgroundImage: `url(${wavesWatermark})` }}
      />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-4 pt-16 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 flex items-center justify-center gap-2 text-white/90">
            <MapPin className="h-5 w-5" />
            <span className="font-inter text-sm tracking-wide">Southern Sri Lanka</span>
          </div>
          
          <div className="transition-all duration-500 ease-in-out">
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
              {currentVilla.title}
            </h1>
            
            <h2 className="font-playfair text-2xl md:text-3xl font-medium text-accent mb-6">
              {currentVilla.subtitle}
            </h2>
            
            <p className="font-inter text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              {currentVilla.description}
            </p>
          </div>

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

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 text-white/80 font-inter text-sm mb-8">
            {currentVilla.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-2">
            {villaSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide 
                    ? 'bg-accent scale-110' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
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