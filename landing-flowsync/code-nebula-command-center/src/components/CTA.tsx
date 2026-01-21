
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ArrowRight, Rocket } from "lucide-react";
import { Card, CardContent } from './ui/card';

const CTA = () => {
  // const [email, setEmail] = useState('');
  // const [isLoading, setIsLoading] = useState(false);
  
  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsLoading(true);
    
  //   // Simulate API call
  //   setTimeout(() => {
  //     toast.success("Welcome aboard! Check your email to complete signup.");
  //     setEmail('');
  //     setIsLoading(false);
  //   }, 1500);
  // };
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
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-space-purple/10 rounded-full blur-3xl z-0"></div>
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-space-blue/10 rounded-full blur-3xl z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-2xl overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-space-gradient opacity-10"></div>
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
          
          {/* <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  <span className="text-gradient">Join the Future of Real-Time Coding</span>
                </h2>
                <p className="text-white/70 mb-6">
                  Sign up today and experience the next generation of collaborative development. 
                  Start coding beyond limits with your team.
                </p>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div 
                        key={i}
                        className={`w-8 h-8 rounded-full border-2 border-space-dark`}
                        style={{ 
                          backgroundColor: ['#9b87f5', '#7E69AB', '#1EAEDB', '#33C3F0'][i % 4],
                          transform: `translateX(${i * 4}px)`
                        }}
                      ></div>
                    ))}
                  </div>
                  <p className="text-sm text-white/70">
                    Joined by <span className="text-white font-semibold">1,000+</span> developers
                  </p>
                </div>
              </div>
              
              <div className="md:w-1/2 w-full">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1">
                      Email address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="bg-space-dark/50 border-space-purple/30 text-white placeholder:text-white/50 focus:border-space-purple-light"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-button-gradient hover:bg-space-accent button-glow text-white py-6"
                    disabled={isLoading}
                  >
                    <Rocket className="mr-2 h-5 w-5" />
                    {isLoading ? "Launching..." : "Launch Your Experience"}
                  </Button>
                  
                  <p className="text-xs text-white/60 text-center">
                    By signing up, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </form>
              </div>
            </div>
          </div> */}
        </div>
      </div>
        
    </section>
  );
};

export default CTA;
