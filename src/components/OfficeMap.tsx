import { MapPin, Phone, Mail, Clock, Building2, Navigation } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { config, getFruitaskUrl } from "@/lib/config";

const OfficeMap = () => {
  const [info, setInfo] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchData();
        const contact_info: string[] = data.result
          .map((item: { Name: string }) => item.Name)
          .filter((area: string) => area);
        setInfo(contact_info || []);
      } catch (error) {
        console.error('Error fetching contact information:', error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  const fetchData = async () => {
    const response = await fetch(getFruitaskUrl(config.fruitask.tables.contactInfo));
    const data = await response.json();
    return data;
  };

  const contactItems = [
    {
      icon: MapPin,
      title: "Address",
      value: info[0] || "Loading...",
      color: "from-blue-500 to-blue-600",
      shadowColor: "shadow-blue-500/20",
    },
    {
      icon: Phone,
      title: "Phone",
      value: info[2] || "+1 (555) 123-4567",
      href: `tel:${info[2] || "+15551234567"}`,
      color: "from-green-500 to-green-600",
      shadowColor: "shadow-green-500/20",
    },
    {
      icon: Mail,
      title: "Email",
      value: info[3] || "contact@nbalaw.com",
      href: `mailto:${info[3] || "contact@nbalaw.com"}`,
      color: "from-purple-500 to-purple-600",
      shadowColor: "shadow-purple-500/20",
    },
    {
      icon: Clock,
      title: "Office Hours",
      value: info[4] || "Mon-Fri: 9AM - 6PM",
      color: "from-amber-500 to-amber-600",
      shadowColor: "shadow-amber-500/20",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="px-4 py-1.5 text-sm font-medium border-primary/30 text-primary">
            <Building2 className="w-4 h-4 mr-2" />
            Our Location
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Visit Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">Office</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Located in the heart of the city, our office is easily accessible for all your legal consultation needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Map Container */}
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl h-[450px] bg-card">
              {loading ? (
                <Skeleton className="w-full h-full" />
              ) : info[1] ? (
                <iframe
                  src={info[1]}
                  height="100%"
                  width="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                  className="grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                  <div className="text-center space-y-3">
                    <Navigation className="w-12 h-12 text-muted-foreground mx-auto" />
                    <p className="text-muted-foreground">Map loading...</p>
                  </div>
                </div>
              )}
              
              {/* Map Overlay Badge */}
              <div className="absolute top-4 left-4 px-4 py-2 rounded-xl bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Open Now</span>
              </div>
            </div>
          </div>

          {/* Contact Information Cards */}
          <div className="space-y-4">
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              const content = (
                <div 
                  className={`group p-5 rounded-xl bg-card border border-border/50 hover:border-primary/30 shadow-lg hover:shadow-xl ${item.shadowColor} transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg ${item.shadowColor}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                        {item.title}
                        {item.href && (
                          <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            Click to {item.title === "Phone" ? "call" : "email"}
                          </span>
                        )}
                      </h3>
                      {loading ? (
                        <Skeleton className="h-5 w-3/4" />
                      ) : (
                        <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );

              return item.href ? (
                <a 
                  key={index}
                  href={item.href}
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={index}>
                  {content}
                </div>
              );
            })}

            {/* CTA Card */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary to-primary/90 text-primary-foreground shadow-xl shadow-primary/20">
              <h3 className="font-bold text-lg mb-2">Need Immediate Assistance?</h3>
              <p className="text-primary-foreground/80 text-sm mb-4">
                Our team is ready to help you with your legal matters. Don't hesitate to reach out.
              </p>
              <a 
                href="/appointment"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-primary font-medium text-sm hover:bg-white/90 transition-colors duration-200"
              >
                Schedule a Visit
                <Navigation className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeMap;
