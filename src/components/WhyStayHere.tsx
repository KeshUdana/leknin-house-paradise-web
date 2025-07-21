import { Card } from "@/components/ui/card";
import { Heart, Compass, Palmtree, Crown, Sunset, Waves } from "lucide-react";
import leavesWatermark from "@/assets/leaves-watermark.png";

export const WhyStayHere = () => {
  const reasons = [
    {
      icon: Heart,
      title: "Peaceful Retreat",
      description: "Escape the hustle and bustle in our serene sanctuary, where tranquility meets luxury.",
      gradient: "bg-gradient-hero"
    },
    {
      icon: Crown,
      title: "Luxury Experience",
      description: "Indulge in premium amenities and personalized service that exceeds expectations.",
      gradient: "bg-gradient-sunset"
    },
    {
      icon: Palmtree,
      title: "Natural Beauty",
      description: "Surrounded by lush tropical gardens and pristine beaches for the ultimate getaway.",
      gradient: "bg-gradient-tropical"
    },
    {
      icon: Compass,
      title: "Cultural Immersion",
      description: "Experience authentic Sri Lankan culture, cuisine, and warm hospitality.",
      gradient: "bg-gradient-ocean"
    },
    {
      icon: Sunset,
      title: "Breathtaking Views",
      description: "Wake up to stunning sunrise views and end your day with magical sunsets.",
      gradient: "bg-gradient-sunset"
    },
    {
      icon: Waves,
      title: "Ocean Access",
      description: "Direct beach access for swimming, surfing, and water sports adventures.",
      gradient: "bg-gradient-hero"
    }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Watermark Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] bg-no-repeat bg-left bg-contain pointer-events-none"
        style={{ 
          backgroundImage: `url(${leavesWatermark})`,
          filter: 'sepia(100%) saturate(200%) hue-rotate(200deg) brightness(0.8)'
        }}
      />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-inter text-sm tracking-wide text-primary uppercase mb-4 block">
            The Experience
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Stay at Leknin House?
          </h2>
          <p className="font-inter text-muted-foreground max-w-3xl mx-auto text-lg">
            Discover what makes our villa the perfect destination for your dream vacation. 
            From luxury amenities to natural beauty, every moment here is designed to create 
            unforgettable memories.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <Card 
              key={index} 
              className="group p-8 hover:shadow-floating transition-all duration-300 border-0 bg-card/60 backdrop-blur-sm hover:-translate-y-2"
            >
              <div className="text-center">
                <div className={`inline-flex p-4 rounded-full ${reason.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <reason.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-4">
                  {reason.title}
                </h3>
                
                <p className="font-inter text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 p-6 bg-gradient-hero rounded-2xl text-white shadow-floating">
            <div>
              <h3 className="font-playfair text-2xl font-bold mb-2">
                Ready for Your Dream Vacation?
              </h3>
              <p className="font-inter text-white/90">
                Book your stay and experience the magic of Leknin House
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};