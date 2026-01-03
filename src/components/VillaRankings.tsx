import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import bookingLogo from "../assets/bookingcom-1.svg";
import agodaLogo from "../assets/agoda.svg";
import airbnbLogo from "../assets/airbnb.svg";

interface Ranking {
  platform: string;
  link: string;
  logo: string;
  color: string;
}

const VillaRankings = () => {
  const rankings: Ranking[] = [
    {
      platform: "Agoda",
      link: "https://www.agoda.com/en-ie/the-ehela/hotel/tangalle-lk.html?cid=1844104&ds=zXSRfEXBX77hP7gt",
      logo: agodaLogo,
      color: "from-green-500 to-green-600"
    },
    {
      platform: "Booking.com",
      link: "https://www.booking.com/hotel/lk/the-ehela.html",
      logo: bookingLogo,
      color: "from-blue-500 to-blue-600"
    },
    {
      platform: "Airbnb",
      link: "https://www.airbnb.com/",
      logo: airbnbLogo,
      color: "from-pink-500 to-red-500"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-background via-background/95 to-accent/5 watermark-waves">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            See us on the Top Travel Platforms
          </h2>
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
              <h3 className="text-xl font-bold text-foreground mb-6">
                {ranking.platform}
              </h3>

              {/* View Property Button */}
              <Button
                variant="outline"
                size="sm"
                className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                onClick={() => window.open(ranking.link, "_blank")}
              >
                Book Us Now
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
