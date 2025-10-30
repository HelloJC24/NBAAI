import { Mail, Phone, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
interface Attorney {
  name: string;
  title: string;
  specialization: string;
  email: string;
  phone: string;
  image: string;
}

interface ApiResponseItem {
  Name: string;
  Info: string;
  Email: string;
  Profile: string;
}

interface ApiResponse {
  success: boolean;
  result: ApiResponseItem[];
}




const AttorneyProfile = () => {

  const [attorneys, setAttorneys] = useState<Attorney[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttorneys = async () => {
      try {
        const response = await fetch('https://api.fruitask.com/v3/tables/Mgk9K6K5u9rRzqQ/rows/?api_key=6ffafc2b813a321388ab3bda547b79dd');
        const data: ApiResponse = await response.json();
        
        if (data.success) {
          const mappedAttorneys: Attorney[] = data.result
            .filter(item => item.Name && item.Email) // Filter out empty entries
            .map(item => ({
              name: item.Name,
              title: "Attorney", // Default title since not provided in API
              specialization: item.Info || "General Practice",
              email: item.Email,
              phone: "+1 (555) 000-0000", // Default phone since not provided in API
              image: item.Profile || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
            }));
          setAttorneys(mappedAttorneys);
        }
      } catch (error) {
        console.error('Error fetching attorneys:', error);
        // Fallback to default data on error
        setAttorneys([
          {
            name: "Sarah Johnson",
            title: "Senior Partner",
            specialization: "Corporate Law & Litigation",
            email: "sarah.johnson@nba-law.com",
            phone: "+1 (555) 123-4567",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchAttorneys();
  }, []);


  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Our Legal Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet our experienced attorneys dedicated to providing exceptional legal representation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {attorneys.map((attorney, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={attorney.image}
                  alt={attorney.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-1">{attorney.name}</h3>
                <p className="text-secondary font-medium mb-2">{attorney.title}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Briefcase className="w-4 h-4" />
                  <span>{attorney.specialization}</span>
                </div>
                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-primary" />
                    <a href={`mailto:${attorney.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                      {attorney.email}
                    </a>
                  </div>
                  <div className="hidden flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-primary" />
                    <a href={`tel:${attorney.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                      {attorney.phone}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AttorneyProfile;
