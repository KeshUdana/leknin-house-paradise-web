import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import palmWatermark from "@/assets/palm-watermark.png";

export const VillaTestimonials = () => {
  const testimonials = [
    {
      name: "Sarah & Michael Johnson",
      location: "London, UK",
      rating: 5,
      text: "Leknin House exceeded all our expectations! The villa is absolutely stunning, and the attention to detail is incredible. Waking up to ocean views every morning was pure magic. We'll definitely be back!",
      date: "December 2023"
    },
    {
      name: "Emma Thompson",
      location: "Sydney, Australia",
      rating: 5,
      text: "The perfect blend of luxury and tranquility. The staff was amazing, the chef service was outstanding, and the villa itself is a masterpiece. This was the most relaxing vacation we've ever had.",
      date: "November 2023"
    },
    {
      name: "David & Lisa Chen",
      location: "Singapore",
      rating: 5,
      text: "Leknin House is a true gem! The Santorini-style architecture combined with the tropical surroundings creates an unforgettable atmosphere. The pool area is spectacular, and the beach access is perfect.",
      date: "October 2023"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-5 w-5 ${i < rating ? 'text-sunset fill-current' : 'text-muted-foreground'}`} 
      />
    ));
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-muted/20 via-background to-accent/5">
      {/* Watermark Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] bg-no-repeat bg-right bg-contain pointer-events-none"
        style={{ 
          backgroundImage: `url(${palmWatermark})`,
          filter: 'sepia(100%) saturate(200%) hue-rotate(200deg) brightness(0.8)'
        }}
      />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Quote className="h-6 w-6 text-primary" />
            <span className="font-inter text-sm tracking-wide text-primary uppercase">
              Guest Reviews
            </span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            What Our Guests Say
          </h2>
          <p className="font-inter text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Read what our guests have to say about 
            their unforgettable experiences at Leknin House.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="p-8 border-0 bg-card/60 backdrop-blur-sm hover:shadow-floating transition-all duration-300 hover:-translate-y-2"
            >
              <div className="space-y-4">
                
                {/* Avatar */}
                <div className="flex justify-center">
                  <div className="h-14 w-14 rounded-full overflow-hidden border border-border shadow-sm">
                    <img
                      src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(testimonial.name)}`}
                      alt={`${testimonial.name}'s avatar`}
                      className="object-cover h-full w-full"
                    />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center justify-center gap-1">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Quote */}
                <div className="relative">
                  <Quote className="h-8 w-8 text-accent/20 absolute -top-2 -left-2" />
                  <p className="font-inter text-muted-foreground leading-relaxed relative z-10">
                    {testimonial.text}
                  </p>
                </div>

                {/* Guest Info */}
                <div className="pt-4 border-t border-border text-center">
                  <h4 className="font-inter font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                  <p className="text-xs text-muted-foreground/70 mt-1">
                    {testimonial.date}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 p-6 bg-gradient-hero rounded-2xl text-white shadow-elegant">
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
            <div className="h-12 w-px bg-white/20" />
            <div>
              <p className="font-playfair text-2xl font-bold">98%</p>
              <p className="font-inter text-sm text-white/90">Return Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
