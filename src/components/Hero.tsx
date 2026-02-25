import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-construction.jpg';

export const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal/80" />
      
      {/* Noise Texture */}
      <div className="absolute inset-0 noise-texture" />
      
      {/* Content */}
      <div className="relative z-10 container-custom section-padding text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary font-medium text-sm">Trusted Since 2005</span>
          </div>
          
          {/* Headline */}
          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-concrete mb-6 animate-fade-in animation-delay-200">
            Building Trust.
            <br />
            <span className="text-gradient">Constructing Excellence.</span>
          </h1>
          
          {/* Subtext */}
          <p className="text-concrete/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in animation-delay-400">
            Residential • Commercial • Infrastructure
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in animation-delay-600">
            <Button 
              variant="hero" 
              size="xl"
              onClick={() => scrollToSection('#ongoing-projects')}
            >
              View Projects
            </Button>
            <Button 
              variant="hero-outline" 
              size="xl"
              onClick={() => scrollToSection('#contact')}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-concrete/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};
