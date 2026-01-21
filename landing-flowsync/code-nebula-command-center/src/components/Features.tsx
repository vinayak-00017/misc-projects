
import React, { useEffect, useRef } from 'react';
import { cn } from "@/lib/utils";
import { 
  Code, 
  LucideIcon, 
  Pencil, 
  Share2, 
  SquareCode, 
  Users, 
  Workflow
} from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay: number;
  iconBg: string;
}

const FeatureCard = ({ icon: Icon, title, description, delay, iconBg }: FeatureCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            cardRef.current?.classList.add('animate-warp-speed');
          }, delay);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [delay]);
  
  return (
    <div 
      ref={cardRef}
      className="glass-card p-6 opacity-0 relative overflow-hidden group"
    >
      <div className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
        iconBg
      )}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-gradient transition-all duration-300">
        {title}
      </h3>
      <p className="text-white/70">
        {description}
      </p>
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-space-gradient rounded-full opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
    </div>
  );
};

const Features = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          titleRef.current?.classList.add('animate-warp-speed');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    
    if (titleRef.current) {
      observer.observe(titleRef.current);
    }
    
    return () => {
      if (titleRef.current) {
        observer.unobserve(titleRef.current);
      }
    };
  }, []);
  
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 w-96 h-96 bg-space-purple/10 rounded-full blur-3xl z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-xl mx-auto text-center mb-16">
          <h2 
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold mb-6 opacity-0"
          >
            <span className="text-gradient">Futuristic Features</span>
          </h2>
          <p className="text-white/70">
            Unlock the next generation of development collaboration tools designed 
            for teams working across the cosmos.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Pencil}
            title="Whiteboard Collaboration"
            description="Design scalable systems with our intuitive, real-time whiteboard that synchronizes across all team members instantly."
            delay={0}
            iconBg="bg-space-purple/30"
          />
          
          <FeatureCard 
            icon={Code}
            title="Real-Time Code Editor"
            description="Code together with a feature-rich editor enabling simultaneous editing and instant feedback across your entire team."
            delay={200}
            iconBg="bg-space-blue/30"
          />
          
          <FeatureCard 
            icon={SquareCode}
            title="DSA Practice Environment"
            description="Practice data structures and algorithms together in a LeetCode-inspired environment with real-time collaboration."
            delay={400}
            iconBg="bg-space-accent/30"
          />
          
          <FeatureCard 
            icon={Users}
            title="Multi-User Sessions"
            description="Invite unlimited team members to join your coding sessions with role-based permissions and access controls."
            delay={600}
            iconBg="bg-space-blue/30"
          />
          
          <FeatureCard 
            icon={Workflow}
            title="Version Control Integration"
            description="Seamlessly integrate with Git workflows and instantly push collaborative changes to your repositories."
            delay={800}
            iconBg="bg-space-purple/30"
          />
          
          <FeatureCard 
            icon={Share2}
            title="Instant Sharing"
            description="Generate shareable links to invite others to view or collaborate on your projects with a single click."
            delay={1000}
            iconBg="bg-space-accent/30"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
