import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Calendar } from "lucide-react";

export const VillaNavigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setIsAtTop(scrollTop < 100);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Don't hide navbar on mobile when menu is open
      if (isMenuOpen) return;
      
      if (e.clientY <= 100) {
        setIsVisible(true);
      } else if (window.pageYOffset > 100) {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMenuOpen]);

  const navItems = [
    { label: "Home", href: isHomePage ? "#home" : "/", isExternal: !isHomePage },
    { label: "About", href: "/about", isExternal: true },
    { label: "Gallery", href: isHomePage ? "#gallery" : "/#gallery", isExternal: !isHomePage },
    { label: "Amenities", href: isHomePage ? "#amenities" : "/#amenities", isExternal: !isHomePage },
    { label: "Activities", href: isHomePage ? "#activities" : "/#activities", isExternal: !isHomePage },
    { label: "Location", href: isHomePage ? "#location" : "/#location", isExternal: !isHomePage },
    { label: "Testimonials", href: isHomePage ? "#testimonials" : "/#testimonials", isExternal: !isHomePage },
    { label: "Contact", href: isHomePage ? "#contact" : "/#contact", isExternal: !isHomePage },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isVisible || isAtTop 
        ? 'translate-y-0 bg-primary shadow-lg' 
        : '-translate-y-full bg-primary/95'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="font-playfair text-2xl font-bold text-white">
              Leknin House
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              item.isExternal ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="font-inter text-white/90 hover:text-white transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-inter text-white/90 hover:text-white transition-colors text-sm"
                >
                  {item.label}
                </a>
              )
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="villa" size="sm" className="font-inter font-medium">
              <Phone className="h-4 w-4" />
              Call Now
            </Button>
            <Button variant="luxury" size="sm" className="font-inter font-medium">
              <Calendar className="h-4 w-4" />
              Book Stay
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="villa"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-white/20 animate-fade-in">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                item.isExternal ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="font-inter text-foreground hover:text-primary transition-colors py-2 text-base"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="font-inter text-foreground hover:text-primary transition-colors py-2 text-base"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )
              ))}
              <div className="pt-4 border-t border-border flex flex-col space-y-3">
                <Button variant="outline" size="sm" className="font-inter font-medium justify-start">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
                <Button variant="default" size="sm" className="font-inter font-medium justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Stay
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};