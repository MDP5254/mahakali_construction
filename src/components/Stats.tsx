import { useEffect, useState, useRef } from 'react';
import { Building, Users, Calendar, HardHat } from 'lucide-react';

const stats = [
  { icon: Building, value: 50, suffix: '+', label: 'Projects Completed' },
  { icon: Users, value: 1200, suffix: '+', label: 'Happy Clients' },
  { icon: Calendar, value: 25, suffix: '+', label: 'Years of Experience' },
  { icon: HardHat, value: 150, suffix: '+', label: 'Skilled Workers' },
];

const useCountUp = (end: number, duration: number = 2000, start: boolean = false) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!start) return;
    
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);
  
  return count;
};

export const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-charcoal section-padding relative overflow-hidden noise-texture">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, hsl(var(--primary)) 35px, hsl(var(--primary)) 70px)'
        }} />
      </div>
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ 
  stat, 
  index, 
  isVisible 
}: { 
  stat: typeof stats[0]; 
  index: number; 
  isVisible: boolean;
}) => {
  const count = useCountUp(stat.value, 2000 + index * 200, isVisible);
  
  return (
    <div 
      className="text-center"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <stat.icon className="w-8 h-8 text-primary" />
      </div>
      <div className="font-heading font-bold text-4xl md:text-5xl text-concrete mb-2">
        {count}{stat.suffix}
      </div>
      <div className="text-concrete/70 font-medium">{stat.label}</div>
    </div>
  );
};
