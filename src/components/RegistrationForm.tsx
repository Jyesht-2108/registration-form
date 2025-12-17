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
    // Clear error when user starts typing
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
        <div className="glass-card p-8 md:p-12 gradient-border scanline">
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
              <DataRow icon={<User className="w-5 h-5" />} label="Full Name" value={formData.fullName} />
              <DataRow icon={<Mail className="w-5 h-5" />} label="Email" value={formData.email} />
              <DataRow icon={<Phone className="w-5 h-5" />} label="Phone" value={formData.phone} />
              <DataRow icon={<Calendar className="w-5 h-5" />} label="Date of Birth" value={formatDate(formData.dateOfBirth)} />
              <DataRow icon={<MapPin className="w-5 h-5" />} label="Address" value={formData.address} />
              <DataRow icon={<Briefcase className="w-5 h-5" />} label="Occupation" value={formData.occupation} />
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
      <div className="glass-card p-8 md:p-12 gradient-border">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground neon-text mb-2">
            Application Form
          </h2>
          <p className="text-muted-foreground">Fill in your details to register</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <FormField
            icon={<User className="w-5 h-5" />}
            label="Full Name"
            name="fullName"
            type="text"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleInputChange}
            error={errors.fullName}
          />

          <FormField
            icon={<Mail className="w-5 h-5" />}
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleInputChange}
            error={errors.email}
          />

          <FormField
            icon={<Phone className="w-5 h-5" />}
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleInputChange}
            error={errors.phone}
          />

          <FormField
            icon={<Calendar className="w-5 h-5" />}
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            placeholder=""
            value={formData.dateOfBirth}
            onChange={handleInputChange}
            error={errors.dateOfBirth}
          />

          <FormField
            icon={<MapPin className="w-5 h-5" />}
            label="Address"
            name="address"
            type="text"
            placeholder="Enter your address"
            value={formData.address}
            onChange={handleInputChange}
            error={errors.address}
          />

          <FormField
            icon={<Briefcase className="w-5 h-5" />}
            label="Occupation"
            name="occupation"
            type="text"
            placeholder="Enter your occupation"
            value={formData.occupation}
            onChange={handleInputChange}
            error={errors.occupation}
          />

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

interface FormFieldProps {
  icon: React.ReactNode;
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const FormField = ({ icon, label, name, type, placeholder, value, onChange, error }: FormFieldProps) => (
  <div className="space-y-2 group">
    <Label htmlFor={name} className="flex items-center gap-2 text-foreground font-medium">
      <span className="text-primary transition-colors duration-300 group-focus-within:text-secondary">
        {icon}
      </span>
      {label}
    </Label>
    <Input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={error ? "border-destructive focus:border-destructive" : ""}
    />
    {error && (
      <p className="text-destructive text-sm animate-fade-in">{error}</p>
    )}
  </div>
);

interface DataRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const DataRow = ({ icon, label, value }: DataRowProps) => (
  <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-primary/10 hover:border-primary/30 transition-colors duration-300">
    <span className="text-primary mt-0.5">{icon}</span>
    <div className="flex-1 min-w-0">
      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</p>
      <p className="text-foreground font-medium break-words">{value}</p>
    </div>
  </div>
);

export default RegistrationForm;
