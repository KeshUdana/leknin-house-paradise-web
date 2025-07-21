import { Star, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import bookingLogo from '../assets/bookingcom-1.svg';
import tripAdvisorLogo from '../assets/tripadvisor-seeklogo.png';
import airbnbLogo from '../assets/airbnb.svg';

interface Ranking {
  platform: string;
  rating: number;
  reviews: number;
  badge: string;
  link: string;
  logo: string;
  color: string;
}

const VillaRankings = () => {
  const rankings: Ranking[] = [
    {
      platform: "TripAdvisor",
      rating: 4.9,
      reviews: 127,
      badge: "Certificate of Excellence",
      link: "https://tripadvisor.com/property-link",
      logo: tripAdvisorLogo,
      color: "from-green-500 to-green-600"
    },
    {
      platform: "Booking.com",
      rating: 9.4,
      reviews: 89,
      badge: "Guest Favorite",
      link: "https://booking.com/property-link",
      logo: bookingLogo,
      color: "from-blue-500 to-blue-600"
    },
    {
      platform: "Airbnb",
      rating: 4.95,
      reviews: 156,
      badge: "Superhost",
      link: "https://airbnb.com/property-link",
      logo: airbnbLogo,
      color: "from-pink-500 to-red-500"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-background via-background/95 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Recognized Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Top-rated across all major booking platforms
          </p>
        </div>
      
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {rankings.map((ranking) => (
            <div
              key={ranking.platform}
              className="group relative bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Platform Logo */}
              <div className="mb-4 flex justify-center items-center h-10">
                <img 
                  src={ranking.logo} 
                  alt={`${ranking.platform} logo`} 
                  className="h-8 object-contain" 
                />
              </div>
              
              {/* Platform Name */}
              <h3 className="text-xl font-bold text-foreground mb-2">
                {ranking.platform}
              </h3>
              
              {/* Rating */}
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="text-3xl font-bold text-foreground">
                  {ranking.platform === "Booking.com" ? ranking.rating : ranking.rating.toFixed(1)}
                </span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(ranking.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              {/* Reviews Count */}
              <p className="text-muted-foreground mb-4">
                Based on {ranking.reviews} reviews
              </p>
              
              {/* Badge */}
              <div className={`inline-block bg-gradient-to-r ${ranking.color} text-white px-4 py-2 rounded-full text-sm font-medium mb-6`}>
                {ranking.badge}
              </div>
              
              {/* View Property Button */}
              <Button
                variant="outline"
                size="sm"
                className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                onClick={() => window.open(ranking.link, '_blank')}
              >
                View Property
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { VillaRankings };