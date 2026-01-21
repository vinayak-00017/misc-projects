
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

const Index = () => {
  return (
    <div className="min-h-screen bg-space-dark overflow-x-hidden">
      <Toaster position="top-center" />
      <Navbar />
      <Hero />
      <Features />
      {/* <CTA /> */}
      <Footer />
    </div>
  );
};

export default Index;
