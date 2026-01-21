
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ArrowRight, Rocket, Code, CheckCircle, Calendar, Mail, Layers, Users, Lightbulb } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LaunchingSoon = () => {
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Thank you! We'll notify you when we launch.");
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-space-dark overflow-x-hidden">
      <Navbar />
      
      <section className="container mx-auto px-4 pt-28 pb-20">
        <div className="flex flex-col items-center justify-center text-center max-w-5xl mx-auto relative">
          <div className="absolute inset-0 -z-10 starfield opacity-70"></div>
          
          <div className="space-y-6 mb-12">
            <div className="flex items-center justify-center space-x-3">
              <Rocket className="h-10 w-10 text-space-purple-light animate-pulse" />
              <Calendar className="h-10 w-10 text-space-purple-light" />
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gradient mb-4">
              Launching Q3 2024
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
              FlowSync is bringing real-time collaborative coding to developers worldwide. Join our early access list to be the first to experience the future of coding.
            </p>
          </div>
          
          <Card className="glass-card w-full max-w-lg p-1 mb-14">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-semibold text-white mb-2">Get Notified at Launch</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 bg-white/10 border-white/10 text-white placeholder:text-white/50"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Button 
                    type="submit" 
                    className="bg-button-gradient hover:bg-space-accent button-glow text-white"
                  >
                    Notify Me
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
          
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gradient mb-8">
              Code Beyond Limits
            </h2>
            <p className="text-lg text-white/80 max-w-3xl mx-auto mb-10">
              FlowSync is revolutionizing how developers collaborate, with powerful real-time features designed for modern development teams.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard 
                icon={<Layers className="h-6 w-6 text-space-purple-light" />}
                title="Real-time Collaboration" 
                description="Code and design together with your team in real-time, no matter where you are." 
              />
              <FeatureCard 
                icon={<Lightbulb className="h-6 w-6 text-space-purple-light" />}
                title="Interactive Whiteboard" 
                description="Design systems and architectures with an intuitive collaborative whiteboard." 
              />
              <FeatureCard 
                icon={<Users className="h-6 w-6 text-space-purple-light" />}
                title="DSA Practice Arena" 
                description="Practice data structures and algorithms together in a dedicated space." 
              />
            </div>
          </div>
          
          <Card className="glass-card w-full max-w-4xl mb-16">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Launch Roadmap</CardTitle>
              <CardDescription className="text-white/70">Our journey to revolutionize collaborative coding</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-6">
                <RoadmapItem 
                  phase="Phase 1: Beta Testing"
                  date="August 2024"
                  description="Limited access beta for early adopters and feedback collection."
                />
                <RoadmapItem 
                  phase="Phase 2: Official Launch"
                  date="September 2024"
                  description="Public release with core features available to all users."
                />
                <RoadmapItem 
                  phase="Phase 3: Enterprise Features"
                  date="Q4 2024"
                  description="Roll out of team collaboration features for enterprise customers."
                />
              </div>
            </CardContent>
          </Card>
          
          <div className="max-w-3xl mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gradient mb-8">
              Why FlowSync?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <BenefitCard
                icon={<Code className="h-6 w-6 text-space-purple-light" />}
                title="Rich Code Editor"
                description="Feature-rich editor with syntax highlighting, autocompletion, and real-time collaboration."
              />
              <BenefitCard
                icon={<CheckCircle className="h-6 w-6 text-space-purple-light" />}
                title="Seamless Integration"
                description="Works with your existing tools and workflows, no disruption to your team."
              />
              <BenefitCard
                icon={<Mail className="h-6 w-6 text-space-purple-light" />}
                title="Instant Communication"
                description="Built-in chat and commenting system to discuss code without leaving the platform."
              />
              <BenefitCard
                icon={<Rocket className="h-6 w-6 text-space-purple-light" />}
                title="Developer-First Design"
                description="Created by developers for developers, with a focus on productivity and ease of use."
              />
            </div>
          </div>
          
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gradient mb-8">
              Early Access Benefits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BenefitCard
                icon={<CheckCircle className="h-6 w-6 text-space-purple-light" />}
                title="Priority Access"
                description="Be among the first to experience FlowSync's collaborative features."
              />
              <BenefitCard
                icon={<Code className="h-6 w-6 text-space-purple-light" />}
                title="Extended Free Trial"
                description="Get an exclusive 3-month free trial of all premium features."
              />
              <BenefitCard
                icon={<Mail className="h-6 w-6 text-space-purple-light" />}
                title="Development Updates"
                description="Receive regular insider updates on new features and improvements."
              />
              <BenefitCard
                icon={<Rocket className="h-6 w-6 text-space-purple-light" />}
                title="Founding Member Badge"
                description="Show off your early supporter status with an exclusive profile badge."
              />
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => {
  return (
    <Card className="glass-card h-full">
      <CardContent className="p-6 text-center flex flex-col items-center">
        <div className="rounded-full bg-space-purple/20 p-3 mb-4">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-white/70 text-sm">{description}</p>
      </CardContent>
    </Card>
  );
};

const FeaturePreview = ({ title, description }: { title: string, description: string }) => {
  return (
    <Card className="glass-card h-full">
      <CardContent className="p-6 text-center flex flex-col items-center">
        <div className="h-12 w-12 rounded-full bg-space-purple/30 flex items-center justify-center mb-4">
          <div className="h-8 w-8 rounded-full bg-space-purple flex items-center justify-center">
            <span className="text-white text-xs">Soon</span>
          </div>
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-white/70 text-sm">{description}</p>
      </CardContent>
    </Card>
  );
};

const RoadmapItem = ({ phase, date, description }: { phase: string, date: string, description: string }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
      <div className="flex-shrink-0 md:w-1/3">
        <h4 className="text-white font-medium">{phase}</h4>
        <p className="text-white/60 text-sm">{date}</p>
      </div>
      <div className="flex-1 text-white/80 text-left">
        {description}
      </div>
    </div>
  );
};

const BenefitCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => {
  return (
    <Card className="glass-card h-full">
      <CardContent className="p-6 flex flex-col items-start">
        <div className="rounded-full bg-space-purple/20 p-3 mb-4">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-white/70 text-sm">{description}</p>
      </CardContent>
    </Card>
  );
};

export default LaunchingSoon;
