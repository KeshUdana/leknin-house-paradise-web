import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Waves, TreePine, Utensils, Car, Wifi, Wind } from "lucide-react";
import villaInterior from "@/assets/villa-interior.jpg";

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
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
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
              <p className="text-lg">
                Nestled in the tropical paradise of southern Sri Lanka, Leknin House combines 
                the pristine elegance of Santorini architecture with the lush beauty of the 
                Indian Ocean coastline.
              </p>
              
              <p>
                This exclusive villa offers a perfect blend of luxury and serenity, featuring 
                white-washed walls, azure accents, and breathtaking ocean views. Every detail 
                has been carefully curated to provide an unforgettable experience.
              </p>
              
              <p>
                Whether you're seeking a romantic getaway, a family retreat, or a peaceful 
                escape from the world, Leknin House provides the perfect setting for your 
                dream vacation.
              </p>
            </div>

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