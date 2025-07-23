import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera } from "lucide-react";
import { VillaGalleryModal } from "./VillaGalleryModal";
import villaHero from "@/assets/exterior1.jpg";
import villaPool from "@/assets/pool1.jpg";
import villaInterior from "@/assets/interior2.jpg";
import beachSunset from "@/assets/beach1.jpg";


export const VillaGallery = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const galleryImages = [
    {
      src: villaHero,
      alt: "Leknin House Exterior",
      category: "Exterior"
    },
    {
      src: villaPool,
      alt: "Private Pool Area",
      category: "Pool"
    },
    {
      src: villaInterior,
      alt: "Villa Interior",
      category: "Interior"
    },
    {
      src: beachSunset,
      alt: "Beach Sunset",
      category: "Beach"
    }
  ];

  return (
    <section className="relative py-20 bg-muted/30 watermark-tropical">
      {/* CSS decorative elements */}
      <div className="absolute bottom-20 left-10 w-36 h-36 bg-accent/8 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Camera className="h-6 w-6 text-primary" />
            <span className="font-inter text-sm tracking-wide text-primary uppercase">
              Photo Gallery
            </span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Experience the Beauty
          </h2>
          <p className="font-inter text-muted-foreground max-w-2xl mx-auto">
            Explore our stunning villa through these carefully curated images showcasing 
            the elegance and natural beauty of Leknin House.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {galleryImages.map((image, index) => (
            <Card 
              key={index} 
              className="group overflow-hidden cursor-pointer hover:shadow-floating transition-all duration-300 border-0"
              onClick={() => setIsModalOpen(true)}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={image.src}
                  alt={`${image.alt} - Luxury villa accommodation in Mirissa, Sri Lanka`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-white">
                    <span className="text-xs font-inter bg-accent px-2 py-1 rounded-full">
                      {image.category}
                    </span>
                    <h4 className="font-inter font-semibold mt-2 text-sm">
                      {image.alt}
                    </h4>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Button 
            variant="ocean" 
            size="lg" 
            className="font-inter font-medium"
            onClick={() => setIsModalOpen(true)}
          >
            View Full Gallery
          </Button>
        </div>
      </div>

      <VillaGalleryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};