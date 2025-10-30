import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ChatInterface from "@/components/ChatInterface";
import AttorneyProfile from "@/components/AttorneyProfile";
import OfficeMap from "@/components/OfficeMap";
import Footer from "@/components/Footer";
import { useState } from "react";
import logoimage from "../assets/logo.png";


const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[#404040] text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={logoimage} alt="NBA Logo" className="w-16 h-16" />
              <span className="text-2xl font-bold">NBA</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#chat" className="hover:text-secondary transition-colors">
              Chat Assistant
              </a>
              <a href="#attorneys" className="hover:text-secondary transition-colors">
                Our Lawyers
              </a>
              <a href="#contact" className="hover:text-secondary transition-colors">
                Contact
              </a>
              <Button
                variant="secondary"
                onClick={() => navigate("/appointment")}
              >
                Book Appointment
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 pt-16 pb-6">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              BNCG Consulting
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get instant legal guidance with our consulting assistant, backed by experienced attorneys, all for FREE.
            </p>
          </div>
        </div>
      </section>






      {/* Chat Section */}
      <section id="chat" className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <ChatInterface />
          <div className="text-center mt-6">
            <p className="text-muted-foreground mb-4">
              Need to speak with a real attorney?
            </p>
            <Button className="bg-[#404040]" onClick={() => navigate("/appointment")} size="lg">
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Attorney Profiles */}
      <div id="attorneys">
        <AttorneyProfile />
      </div>

      {/* Office Map */}
      <div id="contact">
        <OfficeMap />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
