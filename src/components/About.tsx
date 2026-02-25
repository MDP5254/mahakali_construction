import { CheckCircle } from 'lucide-react';
import aboutImage from '@/assets/about-team.jpg';

const highlights = [
  '25+ Years of Excellence',
  '50+ Completed Projects',
  'ISO 9001:2015 Certified',
  'Award-Winning Team',
];

export const About = () => {
  return (
    <section id="about" className="bg-background section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img 
                src={aboutImage} 
                alt="Our construction team reviewing project plans" 
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-primary rounded-2xl p-6 shadow-yellow">
              <div className="text-primary-foreground text-center">
                <span className="block font-heading font-bold text-4xl">25+</span>
                <span className="text-sm font-medium">Years Experience</span>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-6">
              We Build Your Vision with
              <span className="text-gradient"> Precision & Quality</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Since 2005, BuildCraft Pro has been transforming architectural dreams into concrete reality. 
              Our commitment to excellence, safety, and timely delivery has made us a trusted partner for 
              residential, commercial, and infrastructure projects across the region.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We believe in transparent communication, using only premium materials, and maintaining 
              the highest safety standards. Our experienced team of engineers, architects, and skilled 
              workers ensure every project exceeds expectations.
            </p>
            
            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
