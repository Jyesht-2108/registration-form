import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin, Calendar, Briefcase, CheckCircle2 } from "lucide-react";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  occupation: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  address?: string;
  occupation?: string;
}

const RegistrationForm = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    occupation: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[\d\s\-+()]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Date of birth is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.occupation.trim()) {
      newErrors.occupation = "Occupation is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsAnimating(true);
      setTimeout(() => {
        setSubmitted(true);
        setIsAnimating(false);
      }, 500);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      address: "",
      occupation: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (submitted) {
    return (
      <div className="w-full max-w-2xl mx-auto animate-fade-in">
        <div className="bg-card/90 backdrop-blur-xl border border-primary/30 rounded-xl p-8 md:p-12 shadow-[0_0_30px_hsl(var(--primary)/0.15)]">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6 animate-glow-pulse">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground neon-text mb-2">
              Registration Successful
            </h2>
            <p className="text-muted-foreground">Your application has been submitted</p>
          </div>

          <div className="space-y-6 mb-8">
            <h3 className="text-xl font-display text-primary uppercase tracking-wider border-b border-primary/30 pb-2">
              Submitted Information
            </h3>
            
            <div className="grid gap-4">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-primary/10 hover:border-primary/30 transition-colors duration-300">
                <span className="text-primary mt-0.5"><User className="w-5 h-5" /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Full Name</p>
                  <p className="text-foreground font-medium break-words">{formData.fullName}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-primary/10 hover:border-primary/30 transition-colors duration-300">
                <span className="text-primary mt-0.5"><Mail className="w-5 h-5" /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Email</p>
                  <p className="text-foreground font-medium break-words">{formData.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-primary/10 hover:border-primary/30 transition-colors duration-300">
                <span className="text-primary mt-0.5"><Phone className="w-5 h-5" /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Phone</p>
                  <p className="text-foreground font-medium break-words">{formData.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-primary/10 hover:border-primary/30 transition-colors duration-300">
                <span className="text-primary mt-0.5"><Calendar className="w-5 h-5" /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Date of Birth</p>
                  <p className="text-foreground font-medium break-words">{formatDate(formData.dateOfBirth)}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-primary/10 hover:border-primary/30 transition-colors duration-300">
                <span className="text-primary mt-0.5"><MapPin className="w-5 h-5" /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Address</p>
                  <p className="text-foreground font-medium break-words">{formData.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-primary/10 hover:border-primary/30 transition-colors duration-300">
                <span className="text-primary mt-0.5"><Briefcase className="w-5 h-5" /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Occupation</p>
                  <p className="text-foreground font-medium break-words">{formData.occupation}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button variant="cyber" size="lg" onClick={handleReset}>
              Submit Another Application
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full max-w-2xl mx-auto transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
      <div className="bg-card/90 backdrop-blur-xl border border-primary/30 rounded-xl p-8 md:p-12 shadow-[0_0_30px_hsl(var(--primary)/0.15)]">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground neon-text mb-2">
            Application Form
          </h2>
          <p className="text-muted-foreground">Fill in your details to register</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="flex items-center gap-2 text-foreground font-medium">
              <User className="w-5 h-5 text-primary" />
              Full Name
            </Label>
            <Input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleInputChange}
              className={errors.fullName ? "border-destructive focus:border-destructive" : ""}
            />
            {errors.fullName && (
              <p className="text-destructive text-sm animate-fade-in">{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2 text-foreground font-medium">
              <Mail className="w-5 h-5 text-primary" />
              Email Address
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? "border-destructive focus:border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-destructive text-sm animate-fade-in">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2 text-foreground font-medium">
              <Phone className="w-5 h-5 text-primary" />
              Phone Number
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleInputChange}
              className={errors.phone ? "border-destructive focus:border-destructive" : ""}
            />
            {errors.phone && (
              <p className="text-destructive text-sm animate-fade-in">{errors.phone}</p>
            )}
          </div>

          {/* Date of Birth */}
          <div className="space-y-2">
            <Label htmlFor="dateOfBirth" className="flex items-center gap-2 text-foreground font-medium">
              <Calendar className="w-5 h-5 text-primary" />
              Date of Birth
            </Label>
            <Input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
              className={errors.dateOfBirth ? "border-destructive focus:border-destructive" : ""}
            />
            {errors.dateOfBirth && (
              <p className="text-destructive text-sm animate-fade-in">{errors.dateOfBirth}</p>
            )}
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address" className="flex items-center gap-2 text-foreground font-medium">
              <MapPin className="w-5 h-5 text-primary" />
              Address
            </Label>
            <Input
              id="address"
              name="address"
              type="text"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleInputChange}
              className={errors.address ? "border-destructive focus:border-destructive" : ""}
            />
            {errors.address && (
              <p className="text-destructive text-sm animate-fade-in">{errors.address}</p>
            )}
          </div>

          {/* Occupation */}
          <div className="space-y-2">
            <Label htmlFor="occupation" className="flex items-center gap-2 text-foreground font-medium">
              <Briefcase className="w-5 h-5 text-primary" />
              Occupation
            </Label>
            <Input
              id="occupation"
              name="occupation"
              type="text"
              placeholder="Enter your occupation"
              value={formData.occupation}
              onChange={handleInputChange}
              className={errors.occupation ? "border-destructive focus:border-destructive" : ""}
            />
            {errors.occupation && (
              <p className="text-destructive text-sm animate-fade-in">{errors.occupation}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button type="submit" variant="cyber" size="lg" className="flex-1">
              Submit Application
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={handleReset} className="flex-1">
              Clear Form
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
