import { Users, Award, Shield, Clock, ThumbsUp, HardHat } from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Our team of certified professionals brings decades of combined expertise.',
  },
  {
    icon: Award,
    title: 'Quality Materials',
    description: 'We use only premium, certified materials from trusted suppliers.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect deadlines and deliver projects as promised, every time.',
  },
  {
    icon: ThumbsUp,
    title: 'Transparent Pricing',
    description: 'No hidden costs. Clear, detailed quotes with complete breakdowns.',
  },
  {
    icon: HardHat,
    title: 'Client Satisfaction',
    description: '98% client satisfaction rate with repeat customers and referrals.',
  },
  {
    icon: Shield,
    title: 'Safety Standards',
    description: 'Zero-compromise safety protocols protecting workers and sites.',
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-6">
            Built on Trust,
            <span className="text-gradient"> Driven by Excellence</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We're not just builders; we're your partners in creating lasting structures 
            that stand the test of time.
          </p>
        </div>
        
        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={reason.title}
              className="flex items-start gap-4 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:shadow-yellow transition-all duration-300">
                <reason.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              
              {/* Content */}
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
