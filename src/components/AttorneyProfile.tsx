import { Mail, Phone, Briefcase, Linkedin, Award, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { config, getFruitaskUrl } from "@/lib/config";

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
        const response = await fetch(getFruitaskUrl(config.fruitask.tables.attorneys));
        const data: ApiResponse = await response.json();
        
        if (data.success) {
          const mappedAttorneys: Attorney[] = data.result
            .filter(item => item.Name && item.Email)
            .map(item => ({
              name: item.Name,
              title: "Attorney",
              specialization: item.Info || "General Practice",
              email: item.Email,
              phone: "+1 (555) 000-0000",
              image: item.Profile || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
            }));
          setAttorneys(mappedAttorneys);
        }
      } catch (error) {
        console.error('Error fetching attorneys:', error);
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

  const SkeletonCard = () => (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <CardContent className="p-6 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <div className="pt-4 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 via-muted/50 to-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="px-4 py-1.5 text-sm font-medium border-primary/30 text-primary">
            <Award className="w-4 h-4 mr-2" />
            Expert Legal Team
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">Attorneys</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Experienced legal professionals dedicated to providing exceptional representation and personalized solutions.
          </p>
        </div>

        {/* Attorney Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            attorneys.map((attorney, index) => (
              <Card 
                key={index} 
                className="group overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image Container */}
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={attorney.image}
                    alt={attorney.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Social Links Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <a 
                      href={`mailto:${attorney.email}`}
                      className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-200"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                    <a 
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-200"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm flex items-center gap-1 text-sm font-medium">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  {/* Name and Title */}
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                      {attorney.name}
                    </h3>
                    <p className="text-secondary font-semibold text-sm mt-1">{attorney.title}</p>
                  </div>

                  {/* Specialization */}
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{attorney.specialization}</span>
                  </div>

                  {/* Contact Info */}
                  <div className="pt-4 border-t border-border/50 space-y-3">
                    <a 
                      href={`mailto:${attorney.email}`} 
                      className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 group/link"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover/link:bg-primary/20 transition-colors duration-200">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <span className="truncate">{attorney.email}</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default AttorneyProfile;
