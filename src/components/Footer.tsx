import { HardHat, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import logo from '@/assets/logo.png';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#ongoing-projects' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

const services = [
  'Residential Construction',
  'Commercial Construction',
  'Industrial Projects',
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-charcoal section-padding pb-8 noise-texture">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <a 
  href="#home" 
  onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
  className="flex items-center gap-3 group"
>
  <img
    src={logo}
    alt="Mahakali Construction Logo"
    className="w-16 h-16 object-contain shadow-[inset_0px_0px_4px_0px_#bfbfbf]"
  />

  <span className="font-heading font-bold text-xl text-concrete">
    Mahakali <span className="text-primary">Construction</span>
  </span>
</a>
            <p className="text-concrete/70 leading-relaxed mb-6">
              Building excellence since 2005. We transform visions into reality with precision, 
              quality, and unwavering commitment to safety.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-concrete/10 hover:bg-primary rounded-lg flex items-center justify-center text-concrete/70 hover:text-primary-foreground transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg text-concrete mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-concrete/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg text-concrete mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-concrete/70">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg text-concrete mb-6">Contact Us</h4>
            <ul className="space-y-3 text-concrete/70">
              <li>29 Anurag Bunglow</li>
              <li>Bhat , Gandhinagar</li>
              <li className="pt-2">+91 9825931591</li>
              <li>patelmihir5254@gmail.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-concrete/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-concrete/50 text-sm">
              © {new Date().getFullYear()} Mahakali Construction All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-concrete/50 hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-concrete/50 hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
