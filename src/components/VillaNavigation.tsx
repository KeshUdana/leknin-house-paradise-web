import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Calendar } from "lucide-react";
import logoIcon from "@/assets/icon.png";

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
                  className="font-inter text-blue-800 hover:text-blue-600 transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-inter text-blue-800 hover:text-blue-600 transition-colors text-sm"
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm" className="text-blue-800 border-blue-800 hover:bg-blue-100">
              <Phone className="h-4 w-4" />
              Call Now
            </Button>
            <Button variant="default" size="sm" className="bg-blue-800 text-white hover:bg-blue-700">
              <Calendar className="h-4 w-4" />
              Book Stay
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-blue-800"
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
                    className="font-inter text-blue-800 hover:text-blue-600 transition-colors py-2 text-base"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="font-inter text-blue-800 hover:text-blue-600 transition-colors py-2 text-base"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )
              )}
              <div className="pt-4 border-t border-gray-200 flex flex-col space-y-3">
  {/* Call Now Button with Gradient Border */}
  <Button
    variant="outline"
    size="sm"
    className="justify-start relative overflow-hidden border-2 border-transparent bg-clip-padding bg-gradient-to-r from-blue-500 to-purple-600 text-blue-800 hover:text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
  >
    <Phone className="h-4 w-4 mr-2" />
    Call Now
  </Button>

  {/* Book Stay Button with Solid Gradient */}
  <Button
    variant="default"
    size="sm"
    className="justify-start bg-gradient-to-r from-blue-600 to-purple-700 text-white hover:from-blue-700 hover:to-purple-800 transition-all duration-300 shadow-md"
  >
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
