"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Camera,
  Waves,
  Mountain,
  Utensils,
  TelescopeIcon as Binoculars,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

// Import images
import mirissaBeach from "@/assets/attractions/mirissabeach.jpg"
import whaleWatching from "@/assets/attractions/whale.jpg"
import coconutHill from "@/assets/attractions/coconuttreehill.jpg"
import parrotRock from "@/assets/attractions/parrotrock.jpg"
import localRestaurants from "@/assets/attractions/food.jpg"
import weligamaBay from "@/assets/attractions/wligama.jpg"
import mulkirigalaMonastery from "@/assets/attractions/mulkirigala-rock-temple.jpg"
import galleFort from "@/assets/attractions/fort.jpg"

export const LocalAttractions = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const attractions = [
    {
      icon: Waves,
      title: "Mirissa Beach",
      description: "Perfect for surfing and whale watching with crystal clear waters",
      distance: "2 km away",
      gradient: "bg-gradient-to-br from-blue-400 to-cyan-600",
      image: mirissaBeach,
    },
    {
      icon: Binoculars,
      title: "Whale Watching",
      description: "Spot majestic blue whales and playful dolphins in their natural habitat",
      distance: "5 km away",
      gradient: "bg-gradient-to-br from-indigo-500 to-blue-600",
      image: whaleWatching,
    },
    {
      icon: Mountain,
      title: "Coconut Hill",
      description: "Stunning sunset views and Instagram-worthy photo spots",
      distance: "3 km away",
      gradient: "bg-gradient-to-br from-orange-400 to-pink-500",
      image: coconutHill,
    },
    {
      icon: Camera,
      title: "Parrot Rock",
      description: "Iconic viewpoint and natural swimming pool carved by nature",
      distance: "1 km away",
      gradient: "bg-gradient-to-br from-emerald-400 to-teal-600",
      image: parrotRock,
    },
    {
      icon: Utensils,
      title: "Local Restaurants",
      description: "Authentic Sri Lankan cuisine with fresh seafood and spices",
      distance: "Walking distance",
      gradient: "bg-gradient-to-br from-amber-400 to-orange-500",
      image: localRestaurants,
    },
    {
      icon: Waves,
      title: "Weligama Bay",
      description: "Famous for traditional stilt fishermen and calm waters",
      distance: "8 km away",
      gradient: "bg-gradient-to-br from-blue-500 to-teal-500",
      image: weligamaBay,
    },
    {
      icon: Mountain,
      title: "Mulkirigala Monastery",
      description: "Ancient rock temple with stunning frescoes and panoramic views",
      distance: "30 min drive",
      gradient: "bg-gradient-to-br from-purple-500 to-indigo-600",
      image: mulkirigalaMonastery,
    },
    {
      icon: Camera,
      title: "Galle Fort",
      description: "UNESCO World Heritage colonial fort with cobblestone streets",
      distance: "90 min drive",
      gradient: "bg-gradient-to-br from-rose-400 to-pink-500",
      image: galleFort,
    },
  ]

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % attractions.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, attractions.length])

  const goToSlide = (index: number) => {
    setActiveIndex(index)
    setIsAutoPlaying(false)
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + attractions.length) % attractions.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % attractions.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section className="relative py-20 bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="h-6 w-6 text-primary" />
            <span className="font-inter text-sm tracking-wide text-primary uppercase">Explore Around</span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Local Attractions & Activities
          </h2>
          <p className="font-inter text-muted-foreground max-w-3xl mx-auto text-lg">
            Discover the beauty and culture of southern Sri Lanka through our interactive gallery
          </p>
        </div>

        {/* Main Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Main Image Display */}
          <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden mb-8 group">
            <div
              className="flex transition-transform duration-700 ease-in-out h-full"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {attractions.map((attraction, index) => (
                <div key={index} className="min-w-full h-full relative">
                  <img
                    src={attraction.image}
                    alt={attraction.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay with gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div
                      className={`inline-flex items-center justify-center p-3 rounded-full ${attraction.gradient} mb-4`}
                    >
                      <attraction.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-3">{attraction.title}</h3>
                    <p className="text-lg md:text-xl mb-4 opacity-90">{attraction.description}</p>
                    <div className="flex items-center gap-2 text-sm opacity-80">
                      <MapPin className="h-4 w-4" />
                      <span>{attraction.distance}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              onClick={goToPrevious}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              onClick={goToNext}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Bottom Navigation Bar */}
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-lg">Choose Your Adventure</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? "bg-green-500" : "bg-gray-400"}`} />
                {isAutoPlaying ? "Auto-playing" : "Paused"}
              </div>
            </div>

            {/* Scrollable Activity Bar */}
            <div className="overflow-x-auto">
              <div className="flex gap-3 pb-2">
                {attractions.map((attraction, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`flex-shrink-0 flex items-center gap-3 p-4 rounded-xl transition-all duration-300 min-w-[280px] ${
                      activeIndex === index
                        ? "bg-primary text-primary-foreground shadow-lg scale-105"
                        : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${activeIndex === index ? "bg-white/20" : attraction.gradient}`}>
                      <attraction.icon className={`h-5 w-5 ${activeIndex === index ? "text-white" : "text-white"}`} />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-sm">{attraction.title}</div>
                      <div
                        className={`text-xs ${
                          activeIndex === index ? "text-primary-foreground/80" : "text-muted-foreground"
                        }`}
                      >
                        {attraction.distance}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Progress Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {attractions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}