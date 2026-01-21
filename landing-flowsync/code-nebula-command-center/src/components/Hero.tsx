
import React, { useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const Hero = () => {
  const starsCanvasRef = useRef<HTMLCanvasElement>(null);
  const animatedTextRef = useRef<HTMLHeadingElement>(null);

  // Star animation effect
  useEffect(() => {
    const canvas = starsCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 0.9;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Star properties
    const stars: {x: number, y: number, size: number, speed: number}[] = [];
    const starCount = Math.floor((canvas.width * canvas.height) / 5000);
    
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        speed: 0.05 + Math.random() * 0.1
      });
    }

    // Animation loop
    let animationFrame: number;
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw stars
      stars.forEach(star => {
        ctx.fillStyle = `rgba(255, 255, 255, ${0.5 + Math.random() * 0.5})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Move stars slightly
        star.y += star.speed;
        
        // Reset position if off screen
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }
      });
      
      animationFrame = requestAnimationFrame(animate);
    };
    
    animate();
    
    // Text animation
    setTimeout(() => {
      if (animatedTextRef.current) {
        animatedTextRef.current.classList.add('animate-warp-speed');
      }
    }, 300);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <canvas 
        ref={starsCanvasRef}
        className="absolute top-0 left-0 w-full h-full z-0"
      />
      
      <div className="absolute top-0 left-0 w-full h-full bg-space-gradient opacity-80 z-0"></div>
      
      {/* Nebula effect */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-space-purple/20 rounded-full blur-3xl animate-float z-0"></div>
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-space-blue/20 rounded-full blur-3xl animate-float z-0" style={{ animationDelay: '-2s' }}></div>
      
      <div className="container relative z-10 px-4 mt-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 
            ref={animatedTextRef}
            className="text-5xl md:text-7xl font-bold mb-6 opacity-0"
          >
            <span className="text-gradient">Code Beyond Limits</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto animate-warp-speed" style={{ animationDelay: '0.3s' }}>
            A real-time collaboration platform where developers converge to design,
            code, and solve challenges together in a seamless workspace.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-warp-speed" style={{ animationDelay: '0.6s' }}>
            <Button className="bg-button-gradient hover:bg-space-accent button-glow text-white px-8 py-6 text-lg">
              <Zap className="mr-2 h-5 w-5" />
              Development In Progress
            </Button>
            {/* <Button variant="outline" className="border-space-purple-light text-white hover:bg-space-purple/20">
              Watch Demo
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button> */}
          </div>
          
          {/* <div className="mt-16 relative glass-card p-8 rounded-2xl overflow-hidden animate-warp-speed" style={{ animationDelay: '0.9s' }}>
            <div className="absolute top-0 left-0 w-full h-full bg-space-gradient opacity-10"></div>
            <div className="relative z-10">
              <h3 className="text-xl md:text-2xl font-semibold mb-4 text-gradient">Real-time Collaboration Interface</h3>
              <div className="w-full h-64 rounded-lg bg-space-dark border border-space-purple/30 flex items-center justify-center">
                <div className="glass p-4 rounded-lg">
                  <div className="flex space-x-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex space-x-4">
                    <div className="w-32 h-32 rounded bg-space-purple/20 animate-pulse-glow"></div>
                    <div className="space-y-2">
                      <div className="h-4 w-48 bg-space-purple/30 rounded"></div>
                      <div className="h-4 w-40 bg-space-purple/20 rounded"></div>
                      <div className="h-4 w-44 bg-space-blue/30 rounded"></div>
                      <div className="h-4 w-36 bg-space-blue/20 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
