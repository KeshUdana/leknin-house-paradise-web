import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

export const VillaFooter = () => {
  return (
    <footer className="bg-gradient-to-br from-foreground via-primary to-foreground text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Villa Info */}
          <div>
            <h3 className="font-playfair text-2xl font-bold mb-4">
              Leknin House
            </h3>
            <p className="font-inter text-white/80 mb-6 leading-relaxed">
              Experience the perfect blend of Santorini elegance and Sri Lankan 
              tropical luxury at our exclusive villa retreat.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="villa" size="icon">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="villa" size="icon">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="villa" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-inter font-semibold text-lg mb-4">
              Contact Information
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-accent" />
                <span className="font-inter text-white/80 text-sm">
                  Mirissa, Southern Province, Sri Lanka
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" />
                <span className="font-inter text-white/80 text-sm">
                  +94 77 123 4567
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <span className="font-inter text-white/80 text-sm">
                  info@lekninhouse.com
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-inter font-semibold text-lg mb-4">
              Quick Links
            </h4>
            <div className="space-y-2">
              {[
                "About the Villa",
                "Photo Gallery",
                "Amenities",
                "Local Attractions",
                "Guest Reviews",
                "Contact Us"
              ].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block font-inter text-white/80 hover:text-accent transition-colors text-sm"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-inter font-semibold text-lg mb-4">
              Stay Updated
            </h4>
            <p className="font-inter text-white/80 text-sm mb-4">
              Subscribe to receive special offers and updates about Leknin House.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-white/60 font-inter text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button variant="luxury" size="sm" className="w-full font-inter font-medium">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-inter text-white/60 text-sm">
              © 2024 Leknin House. All rights reserved.
            </p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <a href="#" className="font-inter text-white/60 hover:text-accent transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="font-inter text-white/60 hover:text-accent transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="font-inter text-white/60 hover:text-accent transition-colors text-sm">
                Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};