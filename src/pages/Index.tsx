import { Scale, ArrowRight, Sparkles, Shield, Users, Clock, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import ChatInterface from "@/components/ChatInterface";
import AttorneyProfile from "@/components/AttorneyProfile";
import OfficeMap from "@/components/OfficeMap";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import logoimage from "../assets/logo.png";
import { config } from "@/lib/config";

const Index = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: Shield,
      title: "Expert Legal Advice",
      description: "Get guidance from experienced professionals",
    },
    {
      icon: Clock,
      title: "24/7 AI Support",
      description: "Instant answers to your legal questions",
    },
    {
      icon: Users,
      title: "Personal Consultation",
      description: "Book appointments with real attorneys",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Modern Sticky Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#404040]/95 backdrop-blur-lg shadow-lg shadow-black/10" 
            : "bg-[#404040]"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img 
                  src={logoimage} 
                  alt="NBA Logo" 
                  className="w-12 h-12 rounded-xl shadow-lg group-hover:shadow-primary/30 transition-all duration-300" 
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#404040]"></div>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold text-primary-foreground tracking-tight">{config.app.company}</span>
                <p className="text-[10px] text-primary-foreground/60 -mt-0.5">Law Consulting</p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { name: "Chat Assistant", href: "#chat" },
                { name: "Our Lawyers", href: "#attorneys" },
                { name: "Contact", href: "#contact" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-primary-foreground/80 hover:text-secondary rounded-lg hover:bg-white/5 transition-all duration-200"
                >
                  {item.name}
                </a>
              ))}
              <Button
                variant="secondary"
                onClick={() => navigate("/appointment")}
                className="ml-4 rounded-xl shadow-lg shadow-secondary/25 hover:shadow-secondary/40 hover:scale-105 transition-all duration-200"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-primary-foreground hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 animate-fade-in">
              <nav className="flex flex-col gap-2">
                {[
                  { name: "Chat Assistant", href: "#chat" },
                  { name: "Our Lawyers", href: "#attorneys" },
                  { name: "Contact", href: "#contact" },
                ].map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 text-sm font-medium text-primary-foreground/80 hover:text-secondary rounded-lg hover:bg-white/5 transition-all duration-200"
                  >
                    {item.name}
                  </a>
                ))}
                <Button
                  variant="secondary"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/appointment");
                  }}
                  className="mt-2 rounded-xl"
                >
                  Book Appointment
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <Badge 
              variant="outline" 
              className="px-4 py-2 text-sm font-medium border-primary/30 bg-primary/5 animate-fade-in"
            >
              <Sparkles className="w-4 h-4 mr-2 text-secondary" />
              AI-Powered Legal Assistance
            </Badge>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight animate-fade-in" style={{ animationDelay: "100ms" }}>
              {config.app.company}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-secondary">
                Consulting
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "200ms" }}>
              Get instant legal guidance with our AI consulting assistant, backed by experienced attorneys — 
              <span className="text-primary font-semibold"> all for FREE</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in" style={{ animationDelay: "300ms" }}>
              <a
                href="#chat"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground font-semibold rounded-xl shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
              >
                Start Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/appointment")}
                className="rounded-xl border-2 hover:bg-primary/5 transition-all duration-200"
              >
                Schedule a Meeting
              </Button>
            </div>

            {/* Features Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 animate-fade-in" style={{ animationDelay: "400ms" }}>
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="group flex items-center gap-4 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-foreground">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Scroll Indicator */}
            <div className="pt-8 animate-bounce">
              <a href="#chat" className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <span className="text-sm">Scroll to explore</span>
                <ChevronDown className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <ChatInterface />
          
          {/* CTA Below Chat */}
          <div className="text-center mt-10 p-8 rounded-2xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/50">
            <p className="text-muted-foreground mb-4 text-lg">
              Need to speak with a real attorney?
            </p>
            <Button 
              onClick={() => navigate("/appointment")} 
              size="lg"
              className="rounded-xl bg-gradient-to-r from-[#404040] to-[#505050] hover:from-[#505050] hover:to-[#606060] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Schedule a Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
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
