import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, Mail, Phone, FileText, Send, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import Footer from "@/components/Footer";
import logoimage from "../assets/logo.png";
import { config, getFruitaskUrl } from "@/lib/config";

interface Attorney {
  name: string;
  specialization: string;
}

const Appointment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [attorneys, setAttorneys] = useState<Attorney[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    attorney: "",
    date: "",
    time: "",
    legalMatter: "",
    message: "",
  });

  useEffect(() => {
    const fetchAttorneys = async () => {
      try {
        const response = await fetch(getFruitaskUrl(config.fruitask.tables.attorneys));
        const data = await response.json();
        
        if (data.success) {
          const mappedAttorneys: Attorney[] = data.result
            .filter((item: { Name: string; Email: string }) => item.Name && item.Email)
            .map((item: { Name: string; Info: string }) => ({
              name: item.Name,
              specialization: item.Info || "General Practice",
            }));
          setAttorneys(mappedAttorneys);
        }
      } catch (error) {
        console.error('Error fetching attorneys:', error);
        setAttorneys([
          { name: "Sarah Johnson", specialization: "Corporate Law" },
          { name: "Michael Chen", specialization: "Criminal Defense" },
          { name: "Emily Rodriguez", specialization: "Real Estate" },
        ]);
      }
    };

    fetchAttorneys();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.attorney || !formData.date || !formData.time) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Appointment Request Submitted! 🎉",
      description: "We'll contact you within 24 hours to confirm your appointment.",
    });

    setIsSubmitting(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      attorney: "",
      date: "",
      time: "",
      legalMatter: "",
      message: "",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const formSections = [
    {
      title: "Personal Information",
      icon: User,
      fields: [
        { id: "name", label: "Full Name", type: "text", placeholder: "John Doe", required: true, full: true },
        { id: "email", label: "Email", type: "email", placeholder: "john@example.com", required: true },
        { id: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 123-4567", required: true },
      ],
    },
    {
      title: "Appointment Details",
      icon: Calendar,
      fields: [],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#404040]/95 backdrop-blur-lg text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <a href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img 
                  src={logoimage} 
                  alt="NBA Logo" 
                  className="w-12 h-12 rounded-xl shadow-lg group-hover:shadow-primary/30 transition-all duration-300" 
                />
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold tracking-tight">{config.app.company}</span>
                <p className="text-[10px] text-primary-foreground/60 -mt-0.5">Law Consulting</p>
              </div>
            </a>
            <Button 
              variant="ghost" 
              onClick={() => navigate("/")} 
              className="gap-2 rounded-xl hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Form Section */}
      <section className="py-16 relative">
        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          {/* Header */}
          <div className="text-center mb-12 space-y-4">
            <Badge variant="outline" className="px-4 py-1.5 text-sm font-medium border-primary/30 text-primary">
              <Calendar className="w-4 h-4 mr-2" />
              Free Consultation
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Schedule an <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">Appointment</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Book a consultation with one of our experienced attorneys and get the legal guidance you need.
            </p>
          </div>

          {/* Form Card */}
          <form onSubmit={handleSubmit} className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-3xl blur-lg opacity-50"></div>
            <div className="relative bg-card/80 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-border/50 shadow-2xl space-y-8">
              
              {/* Personal Information */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground">Personal Information</h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium flex items-center gap-1">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="John Doe"
                      className="mt-1.5 h-12 rounded-xl border-border/50 bg-background/50 focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="john@example.com"
                        className="mt-1.5 h-12 rounded-xl border-border/50 bg-background/50 focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                        Phone <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        className="mt-1.5 h-12 rounded-xl border-border/50 bg-background/50 focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

              {/* Appointment Details */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-secondary" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground">Appointment Details</h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="attorney" className="text-sm font-medium flex items-center gap-1">
                      Select Attorney <span className="text-destructive">*</span>
                    </Label>
                    <Select value={formData.attorney} onValueChange={(value) => handleChange("attorney", value)}>
                      <SelectTrigger className="mt-1.5 h-12 rounded-xl border-border/50 bg-background/50">
                        <SelectValue placeholder="Choose an attorney" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {attorneys.map((attorney, index) => (
                          <SelectItem key={index} value={attorney.name.toLowerCase().replace(/\s+/g, '-')}>
                            {attorney.name} - {attorney.specialization}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date" className="text-sm font-medium flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                        Preferred Date <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        className="mt-1.5 h-12 rounded-xl border-border/50 bg-background/50 focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="time" className="text-sm font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                        Preferred Time <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={(e) => handleChange("time", e.target.value)}
                        className="mt-1.5 h-12 rounded-xl border-border/50 bg-background/50 focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="legalMatter" className="text-sm font-medium flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                      Legal Matter
                    </Label>
                    <Select value={formData.legalMatter} onValueChange={(value) => handleChange("legalMatter", value)}>
                      <SelectTrigger className="mt-1.5 h-12 rounded-xl border-border/50 bg-background/50">
                        <SelectValue placeholder="Select type of legal matter" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="corporate">Corporate Law</SelectItem>
                        <SelectItem value="criminal">Criminal Defense</SelectItem>
                        <SelectItem value="family">Family Law</SelectItem>
                        <SelectItem value="realestate">Real Estate</SelectItem>
                        <SelectItem value="contract">Contract Law</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-sm font-medium">
                      Additional Information
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Please provide any additional details about your legal matter..."
                      className="mt-1.5 min-h-[120px] rounded-xl border-border/50 bg-background/50 focus:ring-2 focus:ring-primary/20 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full h-14 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-lg font-semibold shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                    Submitting...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Submit Appointment Request
                    <Send className="w-5 h-5" />
                  </span>
                )}
              </Button>

              {/* Note */}
              <p className="text-sm text-muted-foreground text-center flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                We'll contact you within 24 hours to confirm your appointment.
              </p>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Appointment;
