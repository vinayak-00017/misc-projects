
import { Code, Facebook, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="pt-12 pb-8 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 text-white/80">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Code className="h-6 w-6 text-space-purple-light" />
              <span className="font-bold text-xl text-gradient">FlowSync</span>
            </div>
            <p className="mb-4 max-w-md">
              A real-time collaboration platform where developers converge to design,
              code, and solve challenges together in a seamless cosmic workspace.
            </p>
            <div className="flex space-x-4">
              <SocialLink icon={Twitter} href="#" />
              <SocialLink icon={Github} href="#" />
              <SocialLink icon={Linkedin} href="#" />
              <SocialLink icon={Instagram} href="#" />
              <SocialLink icon={Facebook} href="#" />
            </div>
          </div>
          
          {/* <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2">
              <FooterLink href="#features">Features</FooterLink>
              <FooterLink href="#pricing">Pricing</FooterLink>
              <FooterLink href="#">Integrations</FooterLink>
              <FooterLink href="#">Roadmap</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <FooterLink href="#">About</FooterLink>
              <FooterLink href="#">Blog</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#">Contact</FooterLink>
            </ul>
          </div> */}
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} FlowSync. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

interface SocialLinkProps {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  href: string;
}

const SocialLink = ({ icon: Icon, href }: SocialLinkProps) => {
  return (
    <a 
      href={href}
      className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-space-purple/20 transition-colors"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
};

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
}

const FooterLink = ({ href, children }: FooterLinkProps) => {
  return (
    <li>
      <a href={href} className="hover:text-white transition-colors">
        {children}
      </a>
    </li>
  );
};

export default Footer;
