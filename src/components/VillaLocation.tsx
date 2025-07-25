import { MapPin, Car, Waves, Camera, Utensils, TreePine } from "lucide-react";

export const VillaLocation = () => {
  return (
    <section className="relative py-20 bg-gradient-to-br from-background to-muted/30 watermark-leaves">
      {/* Centered Map Section */}
      <div className="w-full max-w-screen-xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="h-6 w-6 text-primary" />
            <h3 className="font-playfair text-xl sm:text-2xl font-bold text-foreground">
              Leknin House, Tangalle
            </h3>
          </div>

          {/* Google Maps Embed - Full Width */}
          <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg">
            <iframe
              src= "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d991.9566043955549!2d80.787754!3d6.018554000000001!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae14be70a0d71dd%3A0x3f46dfc13e6dd09f!2sEhela!5e0!3m2!1sen!2sus!4v1753417059484!5m2!1sen!2sus"  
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

      {/* Distance Info Section */}
      <div className="mt-16 max-w-screen-lg mx-auto bg-white/60 backdrop-blur-sm rounded-2xl p-8">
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
    </section>
  );
};
