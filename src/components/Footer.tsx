import { Scale } from "lucide-react";
import { Link } from "react-router-dom";
import logoimage from "../assets/logo.png";
import { useEffect,useState } from "react";

const Footer = () => {
const [practice,setPractice] = useState<string[]>([]);

useEffect(() => {
  const getData = async () => {
    try {
      const data = await fetchData();
      const practices: string[] = data.result
        .map((item: { Name: string }) => item.Name)
        .filter((area: string) => area); // Filter out empty entries
      setPractice(practices || []);
    } catch (error) {
      console.error('Error fetching practice areas:', error);
      // Fallback to default practice areas on error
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



//fetch data
const fetchData = async () => {
  const response = await fetch('https://api.fruitask.com/v3/tables/H8q0ZAgBxkN7vtn/rows/?api_key=6ffafc2b813a321388ab3bda547b79dd');
  const data = await response.json();
  return data;
}



  return (
    <footer className="bg-[#404040] text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and About */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logoimage} alt="NBA Logo" className="w-12 h-12" />
              <span className="text-2xl font-bold">NBA</span>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Providing exceptional legal services with integrity, dedication, and expertise. 
              Your trusted partner in navigating complex legal matters.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-secondary">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="https://thebngc.com" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Main Website [BNGC]
                </Link>
              </li>
              <li>
                <Link to="https://gogel.thebngc.com" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Gogel
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Book Appointment
                </Link>
              </li>
              
              <li>
                <a href="#contact" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="font-semibold mb-4 text-secondary">Practice Areas</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              {
                practice.map((area, index) => (
                  <li key={index}>{area}</li>
                ))
              }
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} BNGC NBA Law Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
