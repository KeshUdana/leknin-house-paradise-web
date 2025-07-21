import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Waves, TreePine, Utensils, Car, Wifi, Wind } from "lucide-react";
import villaInterior from "@/assets/villa-interior.jpg";
import leavesWatermark from "@/assets/leaves-watermark.png";

export const VillaAbout = () => {
  const amenities = [
    {
      icon: Waves,
      title: "Private Pool",
      description: "Infinity pool with ocean views"
    },
    {
      icon: TreePine,
      title: "Tropical Gardens",
      description: "Lush landscaped gardens"
    },
    {
      icon: Utensils,
      title: "Chef Service",
      description: "Personal chef available on request"
    },
    {
      icon: Car,
      title: "Airport Transfer",
      description: "Complimentary pickup & drop-off"
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Stay connected in paradise"
    },
    {
      icon: Wind,
      title: "Air Conditioning",
      description: "Climate control throughout"
    }
  ];

  return (
    <section className="relative py-20 bg-background">
      {/* Watermark Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] bg-no-repeat bg-left-top bg-contain pointer-events-none"
        style={{ 
          backgroundImage: `url(${leavesWatermark})`,
          filter: 'sepia(100%) saturate(200%) hue-rotate(200deg) brightness(0.8)'
        }}
      />
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="mb-6">
              <span className="font-inter text-sm tracking-wide text-primary uppercase">
                Your Private Sanctuary
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
                About Leknin House
              </h2>
            </div>
            
            <div className="space-y-6 text-muted-foreground font-inter leading-relaxed">
              
              
        <p> A Serendipitous Discovery
Leknin House was born from a spontaneous stop by Eshantha and his family, captivated by the stunning Pallikudawa Bay and its vibrant natural beauty. Drawn to the lush greenery, friendly birdlife, and serene atmosphere, Esh couldn’t forget this tropical paradise — and decided to bring a dream retreat to life.

Steps from the Beach, Close to Tangalle
Just 150 meters from the beach and a kilometer from Tangalle town, Leknin House offers the perfect balance of seclusion and accessibility. Despite pandemic setbacks, the vision for a peaceful, private haven came to life — surrounded by trees, birds, and ocean breeze.

Nature’s Private Villa Escape
Framed by the golden blossoms of the Ehela tree, Leknin House is more than a villa — it’s a sanctuary for bird lovers and nature seekers. From woodpeckers and peacocks to toucans resting at dusk, each day invites calm, connection, and quiet luxury by the poolside.
          </p>  </div>

            <div className="mt-8">
              <Button variant="luxury" size="lg" className="font-inter font-medium">
                Explore the Villa
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-floating">
              <img
                src={villaInterior}
                alt="Leknin House Interior"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* Amenities Grid */}
        <div className="mt-20">
          <h3 className="font-playfair text-3xl font-bold text-center mb-12 text-foreground">
            Villa Amenities
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((amenity, index) => (
              <Card key={index} className="p-6 hover:shadow-elegant transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-gradient-tropical">
                    <amenity.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-foreground mb-2">
                      {amenity.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};