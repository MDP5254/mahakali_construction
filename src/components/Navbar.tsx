import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, HardHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';


const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { 
    name: 'Projects', 
    href: '#projects',
    dropdown: [
      { name: 'Ongoing Projects', href: '#ongoing-projects' },
      { name: 'Completed Projects', href: '#completed-projects' },
    ]
  },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact Us', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-charcoal/95 backdrop-blur-md shadow-elevated' 
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom section-padding py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
  href="#home" 
  onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
  className="flex items-center gap-3 group"
>
  <img
    src={logo}
    alt="Mahakali Construction Logo"
    className="w-20 h-20 object-contain shadow-[inset_0px_0px_4px_0px_#bfbfbf]"
  />

  <span className="font-heading font-bold text-xl text-concrete">
    Mahakali <span className="text-primary">Construction</span>
  </span>
</a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                {link.dropdown ? (
                  <div 
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button 
                      className="flex items-center gap-1 text-concrete/80 hover:text-primary transition-colors font-medium"
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                    </button>
                    {activeDropdown === link.name && (
                      <div className="absolute top-full left-0 mt-2 w-48 bg-charcoal border border-border rounded-lg shadow-elevated overflow-hidden animate-fade-in">
                        {link.dropdown.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                            className="block px-4 py-3 text-concrete/80 hover:text-primary hover:bg-secondary/10 transition-colors"
                          >
                            {item.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-concrete/80 hover:text-primary transition-colors font-medium"
                  >
                    {link.name}
                  </a>
                )}
              </div>
            ))}
           
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-concrete p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-charcoal/95 backdrop-blur-md rounded-lg p-4 space-y-2">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.dropdown ? (
                  <div>
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                      className="flex items-center justify-between w-full py-3 text-concrete/80 hover:text-primary transition-colors font-medium"
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${activeDropdown === link.name ? 'max-h-40' : 'max-h-0'}`}>
                      {link.dropdown.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                          className="block py-2 pl-4 text-concrete/60 hover:text-primary transition-colors"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="block py-3 text-concrete/80 hover:text-primary transition-colors font-medium"
                  >
                    {link.name}
                  </a>
                )}
              </div>
            ))}
           
          </div>
        </div>
      </div>
    </nav>
  );
};
