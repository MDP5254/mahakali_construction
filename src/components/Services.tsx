import { Home, Building2, Factory, Hammer, PaintBucket, Key } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Construction',
    description: 'From dream homes to apartment complexes, we build living spaces that combine comfort with modern design.',
  },
  {
    icon: Building2,
    title: 'Commercial Construction',
    description: 'Office buildings, retail spaces, and commercial complexes designed for functionality and aesthetics.',
  },
  {
    icon: Factory,
    title: 'Industrial Projects',
    description: 'Warehouses, factories, and industrial facilities built to meet rigorous operational demands.',
  },
  
];

export const Services = () => {
  return (
    <section id="services" className="bg-secondary/30 section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-6">
            Comprehensive Construction
            <span className="text-gradient"> Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From concept to completion, we offer a full range of construction services 
            tailored to meet your specific needs and exceed your expectations.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="group bg-card rounded-2xl p-8 shadow-card card-hover border border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-yellow transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              
              {/* Content */}
              <h3 className="font-heading font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
