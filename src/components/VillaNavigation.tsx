import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Calendar } from "lucide-react";
import logoIcon from "@/assets/icon.jpeg";

export const VillaNavigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const scrollToSection = (sectionId: string) => {
    if (!isHomePage) {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    setIsMenuOpen(false);
    scrollToSection('contact');
  };

  const handleBookStayClick = () => {
    setIsMenuOpen(false);
    scrollToSection('booking'); // Make sure you have a section with id="booking"
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setIsAtTop(scrollTop < 100);
    };

    const handleMouseMove = (e: MouseEvent) => {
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
    { label: "Book Stay", href: isHomePage ? "#contact" : "/#contact", isExternal: !isHomePage }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out ${
        isVisible || isAtTop
          ? 'translate-y-0'
          : '-translate-y-full'
      } bg-white shadow-md backdrop-blur-md`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <img
              src={logoIcon}
              alt="Leknin House Logo"
              className="h-16 w-auto object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) =>
              item.isExternal ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="font-inter text-primary hover:text-accent transition-colors text-sm font-medium relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-tropical group-hover:w-full transition-all duration-300"></span>
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-inter text-primary hover:text-accent transition-colors text-sm font-medium relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-tropical group-hover:w-full transition-all duration-300"></span>
                </a>
              )
            )}
          </div>

        

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary hover:text-accent hover:bg-primary/5"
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
        <div className="md:hidden bg-white backdrop-blur-md border-t border-gray-200 animate-fade-in">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) =>
                item.isExternal ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="font-inter text-primary hover:text-accent transition-colors py-2 text-base font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="font-inter text-primary hover:text-accent transition-colors py-2 text-base font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )
              )}
              <div className="pt-4 border-t border-primary/20 flex flex-col space-y-3">
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};