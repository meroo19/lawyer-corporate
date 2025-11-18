import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Team", href: "#team" },
    { label: "Expertise", href: "#expertise" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 border-b border-border/10 ${isScrolled ? "shadow-lg border-border" : ""
        }`}
      style={{ background: '#1d2256', transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      <div className="container px-6 md:px-12 mx-auto">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="text-2xl font-display font-bold text-foreground text-[#adb2ba]">
            Premier Legal
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[#adb2ba]  transition-colors duration-1000 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-1000 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
            <Button className="group bg-gradient-to-r from-blue-900 to-gray-800 bg-[length:200%_100%] bg-left group-hover:bg-right hover:from-slate-900 hover:to-blue-700 transition-all duration-700 hover:shadow-2xl shadow-[0_0_30px_rgba(59,130,246,0.3)] text-primary-foreground">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-background/40 backdrop-blur-sm">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 text-muted-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button className="w-full mt-4 bg-gradient-to-r from-blue-900 to-gray-800 hover:from-slate-900 hover:to-blue-700 text-primary-foreground transition-all duration-2  000 ease-in-out shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              Get Started
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
