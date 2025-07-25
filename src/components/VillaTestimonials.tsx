import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import guestsBg from "../assets/guests1.jpg"; // ✅ Import the image

export const VillaTestimonials = () => {
  const testimonials = [
    { name: "Kristi", location: "Czechia", rating: 5, text: "I had the pleasure to visit Ehela for a month and it was the most peaceful stay I've ever had. Situated in a beautiful garden, it felt like a sanctuary and I slept like a log! The mornings were the best for me as I could quietly sip my tea on the patio and watch all the birds. I will surely come back." },
    { name: "Jirka", location: "Czechia", rating: 5, text: "I stayed in the villa for a month with my wife and my niece and we truly enjoyed it! I liked the privacy and I admired the way the main house is built, it's very spacious and airy. Next time, I am taking my friends with me and hopefully we will be able to have a barbecue and I can taste Tiger beer and a delicious Sri Lankan rum again." },
    { name: "Marie", location: "France", rating: 5, text: "I was backpacking around Sri Lanka with my best friend and we needed a place to stay for just a couple of nights. So we booked a tiny cabana at Ehela and it was just what we needed. Cosy, air-conned calm spot with a beautiful nearby beach to relax. The owner is really nice and he invited us for dinner with his family who stayed at the villa." },
    { name: "Andre", location: "France", rating: 5, text: "It was a beautiful and pleasant week at Ehela, which was our final and most relaxing part of our holiday. Me and my partner and our dear friends chose this place through a recommendation. The host was really nice and helpful and even arranged our drive back to the airport." },
    { name: "Maarten", location: "Germany", rating: 5, text: "Awesome place to chill as home and do nothing but relax your mind, and soak up the sun at the lovely beaches nearby with a dip in blue waters." },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-5 w-5 ${i < rating ? "text-yellow-400 fill-current" : "text-muted-foreground"}`} />
    ));
  };

  return (
    <section
      className="relative py-20 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${guestsBg})` }}
    >
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div className="relative z-10 container mx-auto px-4 text-white">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Quote className="h-6 w-6 text-yellow-300" />
            <span className="font-inter text-sm tracking-wide uppercase">Guest Reviews</span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">What Our Guests Say</h2>
          <p className="font-inter text-white/80 max-w-2xl mx-auto">Hear what our guests loved most during their stay at Leknin House.</p>
        </div>

        {/* Auto-Scrolling Carousel */}
        <div className="overflow-hidden">
          <div className="flex animate-scroll-x gap-6 w-max">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div key={index} className="w-[90vw] sm:w-[48vw] md:w-[48vw] lg:w-[30vw] flex-shrink-0">
                <Card className="p-6 border-0 bg-white/80 backdrop-blur-sm shadow-md text-black">
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <div className="h-14 w-14 rounded-full overflow-hidden border border-border shadow-sm">
                        <img
                          src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(testimonial.name)}`}
                          alt={`${testimonial.name}'s avatar`}
                          className="object-cover h-full w-full"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-1">
                      {renderStars(testimonial.rating)}
                    </div>
                    <div className="relative">
                      <Quote className="h-8 w-8 text-accent/20 absolute -top-2 -left-2" />
                      <p className="font-inter leading-relaxed relative z-10 text-muted-foreground">{testimonial.text}</p>
                    </div>
                    <div className="pt-4 border-t border-border text-center">
                      <h4 className="font-inter font-semibold">{testimonial.name}</h4>
                      <p className="text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 p-6 bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl text-white shadow-elegant">
            <div>
              <div className="flex items-center gap-1 justify-center mb-2">
                {renderStars(5)}
              </div>
              <p className="font-playfair text-2xl font-bold">5.0</p>
              <p className="font-inter text-sm text-white/90">Average Rating</p>
            </div>
            <div className="h-12 w-px bg-white/20" />
            <div>
              <p className="font-playfair text-2xl font-bold">100+</p>
              <p className="font-inter text-sm text-white/90">Happy Guests</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
