import { Scale, ExternalLink, ArrowUpRight, Mail, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import logoimage from "../assets/logo.png";
import { useEffect, useState } from "react";
import { config, getFruitaskUrl } from "@/lib/config";

const Footer = () => {
  const [practice, setPractice] = useState<string[]>([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchData();
        const practices: string[] = data.result
          .map((item: { Name: string }) => item.Name)
          .filter((area: string) => area);
        setPractice(practices || []);
      } catch (error) {
        console.error('Error fetching practice areas:', error);
        setPractice([
          "Corporate Law",
          "Criminal Defense",
          "Family Law",
          "Real Estate Law",
          "Contract Law"
        ]);
      }
    };

    getData();
  }, []);

  const fetchData = async () => {
    const response = await fetch(getFruitaskUrl(config.fruitask.tables.practiceAreas));
    const data = await response.json();
    return data;
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-[#2a2a2a] via-[#353535] to-[#404040] text-primary-foreground overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and About */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <img 
                  src={logoimage} 
                  alt="NBA Logo" 
                  className="w-14 h-14 rounded-xl shadow-lg group-hover:shadow-primary/30 transition-all duration-300" 
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-[#353535] flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight">{config.app.company}</span>
                <p className="text-xs text-primary-foreground/60">Law Consulting</p>
              </div>
            </div>
            
            <p className="text-primary-foreground/70 leading-relaxed max-w-md">
              Providing exceptional legal services with integrity, dedication, and expertise. 
              Your trusted partner in navigating complex legal matters with confidence.
            </p>

            {/* Newsletter */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <p className="text-sm font-medium mb-2">Stay Updated</p>
              <p className="text-xs text-primary-foreground/60 mb-3">Get the latest legal insights delivered to your inbox.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/10 text-sm placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all duration-200"
                />
                <button className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground font-medium text-sm hover:bg-secondary/90 transition-colors duration-200">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <div className="w-1 h-6 bg-secondary rounded-full"></div>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Main Website [BNGC]", href: "https://thebngc.com", external: true },
                { name: "Gogel", href: "https://gogel.thebngc.com", external: true },
                { name: "Book Appointment", href: "/appointment", external: false },
                { name: "Contact Us", href: "#contact", external: false },
              ].map((link, index) => (
                <li key={index}>
                  {link.external ? (
                    <a 
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors duration-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/30 group-hover:bg-secondary transition-colors duration-200"></span>
                      <span>{link.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </a>
                  ) : link.href.startsWith('#') ? (
                    <a 
                      href={link.href}
                      className="group flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors duration-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/30 group-hover:bg-secondary transition-colors duration-200"></span>
                      <span>{link.name}</span>
                    </a>
                  ) : (
                    <Link 
                      to={link.href}
                      className="group flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors duration-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/30 group-hover:bg-secondary transition-colors duration-200"></span>
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="space-y-6">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <div className="w-1 h-6 bg-secondary rounded-full"></div>
              Practice Areas
            </h3>
            <ul className="space-y-3">
              {practice.slice(0, 6).map((area, index) => (
                <li key={index} className="group flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors duration-200 cursor-default">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/30 group-hover:bg-secondary transition-colors duration-200"></span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/50 flex items-center gap-1">
              © {currentYear} {config.app.company} {config.app.name}. All rights reserved.
            </p>
            <p className="text-sm text-primary-foreground/50 flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> by {config.app.company} Team
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
