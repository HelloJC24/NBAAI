import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useEffect,useState } from "react";

const OfficeMap = () => {
const [info,setInfo] = useState<string[]>([]);

useEffect(() => {
  const getData = async () => {
    try {
      const data = await fetchData();
      const contact_info: string[] = data.result
        .map((item: { Name: string }) => item.Name)
        .filter((area: string) => area); // Filter out empty entries
      setInfo(contact_info || []);
    } catch (error) {
      console.error('Error fetching contact information:', error);
    }
  };

  getData();
}, []);



//fetch data
const fetchData = async () => {
  const response = await fetch('https://api.fruitask.com/v3/tables/afd05Os7TwaN4B4/rows/?api_key=6ffafc2b813a321388ab3bda547b79dd');
  const data = await response.json();
  return data;
}


  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Visit Our NBA Office</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Located in the heart of the city, our office is easily accessible
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="rounded-lg overflow-hidden border border-border shadow-lg h-[400px]">
            <iframe
            //https://www.google.com/maps/place/BOSS+Hub/@9.7556089,118.7507943,20.58z/data=!4m6!3m5!1s0x33b563001492b231:0xd0ab742c36e48a3f!8m2!3d9.7555641!4d118.750702!16s%2Fg%2F11vx32rxp8?entry=ttu&g_ep=EgoyMDI1MTAyNy4wIKXMDSoASAFQAw%3D%3D
              src={info[1] || ""}
              height="100%"
              width="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            />
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Address</h3>
                  <p className="text-muted-foreground">
                    {info[0] || ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                  <a href="tel:+15551234567" className="text-muted-foreground hover:text-primary transition-colors">
                    {info[2] || "+1 (555) 123-4567"}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Email</h3>
                  <a href={info[3] || ""} className="text-muted-foreground hover:text-primary transition-colors">
                    {info[3] || ""}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Office Hours</h3>
                  <div className="whitespace-pre-line text-muted-foreground space-y-1">
                    {info[4] || ""}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeMap;
