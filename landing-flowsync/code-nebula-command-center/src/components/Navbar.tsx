
import React from 'react';
import { Button } from "@/components/ui/button";
import { Code,Github,  Menu, X, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass py-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Link to="/" className="flex items-center space-x-2">
            <Code className="h-8 w-8 text-space-purple-light" />
            <span className="font-bold text-xl text-gradient">FlowSync</span>
          </Link>
        </div>
        
        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-8">
          {/* <NavLink href="#features">Features</NavLink>
          <NavLink href="#testimonials">Testimonials</NavLink>
          <NavLink href="#pricing">Pricing</NavLink> */}
          {/* <Link to="/launching-soon" className="flex items-center text-white hover:text-space-purple-light transition-colors">
           
          </Link> */}
          <Button  variant="ghost" size="sm" className="text-white hover:text-space-purple-light">
          <Github className="mr-2 h-4 w-4" />
            <a href="https://github.com/vinayak-00017/flow-sync" target="_blank" rel="noopener noreferrer">
              Github
            </a>
          </Button>
          <Button className="bg-button-gradient hover:bg-space-accent button-glow text-white">
          <Rocket className="mr-2 h-4 w-4" />
          Coming Soon
          </Button>
        </div>
        
        {/* Mobile menu button */}
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={toggleMenu}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div className={cn(
        "absolute top-full left-0 w-full glass md:hidden transition-all duration-300 ease-in-out overflow-hidden",
        isMenuOpen ? "max-h-96" : "max-h-0"
      )}>
        <div className="flex flex-col space-y-4 p-4">
          <NavLink href="#features" mobile onClick={toggleMenu}>Features</NavLink>
          <NavLink href="#testimonials" mobile onClick={toggleMenu}>Testimonials</NavLink>
          <NavLink href="#pricing" mobile onClick={toggleMenu}>Pricing</NavLink>
          <Link to="/launching-soon" className="block w-full py-2 text-white hover:text-space-purple-light transition-colors">
            <Rocket className="mr-2 h-4 w-4 inline" />
            Coming Soon
          </Link>
          <Button variant="ghost" size="sm" className="text-white hover:text-space-purple-light justify-start">
            <Github className="mr-2 h-4 w-4" />
            <a href="https://github.com/vinayak-00017/flow-sync" target="_blank" rel="noopener noreferrer">
              Github
            </a>
          </Button>
          <Button className="bg-button-gradient hover:bg-space-accent button-glow text-white w-full">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
};

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  mobile?: boolean;
  onClick?: () => void;
}

const NavLink = ({ href, children, mobile, onClick }: NavLinkProps) => {
  return (
    <a 
      href={href} 
      className={cn(
        "text-white hover:text-space-purple-light transition-colors", 
        mobile && "block w-full py-2"
      )}
      onClick={onClick}
    >
      {children}
    </a>
  );
};

export default Navbar;
