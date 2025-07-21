import { MapPin, Car, Waves, Camera, Utensils, TreePine } from "lucide-react";
import wavesWatermark from "@/assets/waves-watermark.png";

export const VillaLocation = () => {
  const activities = [
    {
      icon: Waves,
      title: "Surfing & Beach",
      description: "World-class surfing spots and pristine beaches just minutes away"
    },
    {
      icon: Camera,
      title: "Whale Watching",
      description: "Mirissa whale watching tours - see blue whales and dolphins"
    },
    {
      icon: TreePine,
      title: "Nature Reserves",
      description: "Explore Yala National Park and Bundala Bird Sanctuary"
    },
    {
      icon: Utensils,
      title: "Local Cuisine",
      description: "Fresh seafood, authentic Sri Lankan dishes, and beachside dining"
    },
    {
      icon: Car,
      title: "Cultural Sites",
      description: "Visit Mulkirigala Temple and historic Galle Fort"
    }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-background to-muted/30">
      {/* Watermark Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] bg-no-repeat bg-left bg-contain pointer-events-none"
        style={{ 
          backgroundImage: `url(${wavesWatermark})`,
          filter: 'sepia(100%) saturate(200%) hue-rotate(200deg) brightness(0.8)'
        }}
      />
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Discover Tangalle
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Located in Sri Lanka's stunning southern coast, Tangalle offers pristine beaches, 
            incredible wildlife, and unforgettable experiences right at your doorstep.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Map Section */}
          <div className="relative order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="h-6 w-6 text-primary" />
                <h3 className="font-playfair text-xl sm:text-2xl font-bold text-foreground">
                  Leknin House, Tangalle
                </h3>
              </div>
              
              {/* Google Maps Embed */}
              <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126646.31621935613!2d80.75!3d6.0242!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173bb6932fce3%3A0x4a35b903f9c64c03!2sTangalle%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl"
                />
              </div>
              
              <div className="mt-4 text-sm text-muted-foreground space-y-1">
                <p>📍 Southern Province, Sri Lanka</p>
                <p>🏖️ 2 minutes walk to pristine beaches</p>
                <p>✈️ 45 minutes from Mattala Airport</p>
              </div>
            </div>
          </div>

          {/* Activities Section */}
          <div className="order-1 lg:order-2">
            <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-foreground mb-6 lg:mb-8">
              Amazing Experiences Nearby
            </h3>
            
            <div className="grid gap-4 sm:gap-6">
              {activities.map((activity, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 sm:p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <activity.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-lg text-foreground mb-2">
                      {activity.title}
                    </h4>
                    <p className="text-muted-foreground text-sm sm:text-base">
                      {activity.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Distance Info */}
        <div className="mt-16 bg-white/60 backdrop-blur-sm rounded-2xl p-8">
          <h3 className="font-playfair text-2xl font-bold text-foreground mb-6 text-center">
            Getting Around
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="text-2xl font-bold text-primary mb-2">2 min</div>
              <div className="text-muted-foreground">Walk to beach</div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold text-primary mb-2">15 min</div>
              <div className="text-muted-foreground">Drive to Mirissa</div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold text-primary mb-2">45 min</div>
              <div className="text-muted-foreground">From airport</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};