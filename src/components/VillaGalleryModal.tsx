import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import villaHero from "@/assets/exterior1.jpg";
import villaPool from "@/assets/pool1.jpg";
import villaInterior from "@/assets/interior2.jpg";
import beachSunset from "@/assets/beach1.jpg";

interface VillaGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VillaGalleryModal = ({ isOpen, onClose }: VillaGalleryModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const galleryImages = [
    {
      src: villaHero,
      alt: "Leknin House Exterior",
      category: "Exterior",
      description: "Stunning architectural design with modern luxury"
    },
    {
      src: villaPool,
      alt: "Private Pool Area",
      category: "Pool",
      description: "Crystal clear waters in your private oasis"
    },
    {
      src: villaInterior,
      alt: "Villa Interior",
      category: "Interior",
      description: "Elegant furnishings and spacious living areas"
    },
    {
      src: beachSunset,
      alt: "Beach Sunset",
      category: "Beach",
      description: "Breathtaking sunsets from your doorstep"
    },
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
  ];

  const minSwipeDistance = 50;

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextImage();
    } else if (isRightSwipe) {
      prevImage();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Glass Card Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden shadow-2xl">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/20 hover:bg-black/40 text-white border-0 rounded-full"
        >
          <X className="h-5 w-5" />
        </Button>

        {/* Image Container */}
        <div 
          className="relative h-[60vh] md:h-[70vh] overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Main Image */}
          <div className="relative h-full">
            <img
              src={galleryImages[currentIndex].src}
              alt={galleryImages[currentIndex].alt}
              className="w-full h-full object-cover transition-all duration-500"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            
            {/* Image Info */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-inter bg-accent px-3 py-1 rounded-full">
                  {galleryImages[currentIndex].category}
                </span>
                <span className="text-xs text-white/80">
                  {currentIndex + 1} of {galleryImages.length}
                </span>
              </div>
              <h4 className="font-playfair text-xl font-semibold mb-1">
                {galleryImages[currentIndex].alt}
              </h4>
              <p className="font-inter text-sm text-white/90">
                {galleryImages[currentIndex].description}
              </p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border-0 rounded-full"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border-0 rounded-full"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>

        {/* Thumbnail Strip */}
        <div className="p-4 bg-white/5">
          <div className="flex gap-2 justify-center overflow-x-auto">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={cn(
                  "flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200",
                  index === currentIndex 
                    ? "border-accent scale-110" 
                    : "border-white/30 hover:border-white/60 hover:scale-105"
                )}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Swipe Indicator */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 md:hidden">
          <div className="flex items-center gap-1 text-white/60 text-xs">
            <span>Swipe to navigate</span>
          </div>
        </div>
      </div>
    </div>
  );
};