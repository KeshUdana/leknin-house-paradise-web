import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Camera, Waves, Mountain, Utensils, Binoculars } from "lucide-react";


export const LocalAttractions = () => {
  const attractions = [
    {
      icon: Waves,
      title: "Mirissa Beach",
      description: "Perfect for surfing and whale watching",
      distance: "2 km away",
      gradient: "bg-gradient-ocean"
    },
    {
      icon: Binoculars,
      title: "Whale Watching",
      description: "Spot blue whales and dolphins",
      distance: "5 km away",
      gradient: "bg-gradient-tropical"
    },
    {
      icon: Mountain,
      title: "Coconut Hill",
      description: "Stunning sunset views and photo spots",
      distance: "3 km away",
      gradient: "bg-gradient-sunset"
    },
    {
      icon: Camera,
      title: "Parrot Rock",
      description: "Iconic viewpoint and natural swimming pool",
      distance: "1 km away",
      gradient: "bg-gradient-hero"
    },
    {
      icon: Utensils,
      title: "Local Restaurants",
      description: "Authentic Sri Lankan cuisine",
      distance: "Walking distance",
      gradient: "bg-gradient-tropical"
    },
    {
      icon: Waves,
      title: "Weligama Bay",
      description: "Famous for stilt fishermen",
      distance: "8 km away",
      gradient: "bg-gradient-ocean"
    },
    {
    icon: Mountain,
    title: "Mulkirigala Monastery",
    description: "Half-hour drive to a rock temple with ancient frescoes",
    distance: "30 min drive",
    gradient: "bg-gradient-hero"
  },
  {
    icon: Camera,
    title: "Galle Fort",
    description: "Charming colonial fort town with vibrant history",
    distance: "90 min drive",
    gradient: "bg-gradient-sunset"
  },
  {
    icon: Waves,
    title: "Weligama Beach",
    description: "Great spot for beginners to learn surfing",
    distance: "45 min drive",
    gradient: "bg-gradient-ocean"
  },
  {
    icon: Binoculars,
    title: "Yala & Udawalawe Safari",
    description: "See wild elephants, leopards and other animals",
    distance: "2–3 hr drive",
    gradient: "bg-gradient-tropical"
  },
  {
    icon: MapPin,
    title: "Kataragama Temple",
    description: "Sacred site for Buddhists and Hindus alike",
    distance: "2.5 hr drive",
    gradient: "bg-gradient-hero"
  },
  {
    icon: Mountain,
    title: "Ella & Neluwa",
    description: "Explore scenic waterfalls and lush tea plantations",
    distance: "2–3 hr drive",
    gradient: "bg-gradient-sunset"
  }
];

  const activities = [
    "Surfing lessons at Mirissa Beach",
    "Whale watching tours (seasonal)",
    "Snorkeling and diving excursions",
    "Cultural temple visits",
    "Local market tours",
    "Traditional cooking classes",
    "Yoga and meditation sessions",
    "Deep sea fishing trips"
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-background via-primary/5 to-background watermark-tropical">
      {/* CSS decorative elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="h-6 w-6 text-primary" />
            <span className="font-inter text-sm tracking-wide text-primary uppercase">
              Explore Around
            </span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Local Attractions & Activities
          </h2>
          <p className="font-inter text-muted-foreground max-w-3xl mx-auto text-lg">
            Discover the beauty and culture of southern Sri Lanka. From pristine beaches 
            to ancient temples, adventure and relaxation await just moments from your villa.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {attractions.map((attraction, index) => (
            <Card 
              key={index} 
              className="group p-6 border-0 bg-card/60 backdrop-blur-sm hover:shadow-floating transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full ${attraction.gradient} group-hover:scale-110 transition-transform duration-300`}>
                  <attraction.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-inter font-semibold text-foreground mb-2">
                    {attraction.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">
                    {attraction.description}
                  </p>
                  <div className="flex items-center gap-2 text-primary text-xs">
                    <MapPin className="h-3 w-3" />
                    <span>{attraction.distance}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
            

        {/* Activities Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Activities List */}
          <div>
            <h3 className="font-playfair text-3xl font-bold text-foreground mb-8">
              Available Activities
            </h3>
            <div className="grid gap-4">
              {activities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-card/30 rounded-lg hover:bg-card/50 transition-colors">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span className="font-inter text-foreground">{activity}</span>
                </div>
              ))}
            </div>
          </div>
          </div>
      </div>
    </section>
  );
};