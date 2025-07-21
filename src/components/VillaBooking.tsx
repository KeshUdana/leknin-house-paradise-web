import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, MessageCircle, Phone, Mail, Users, MapPin } from "lucide-react";
import wavesWatermark from "@/assets/waves-watermark.png";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import emailjs from 'emailjs-com';

export const VillaBooking = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "",
    message: "",
  });

  type FormFields = keyof typeof form;
  type Errors = {
    [K in FormFields]?: string;
  };
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
    if (errors[e.target.id as FormFields]) {
      setErrors({ ...errors, [e.target.id]: "" });
    }
  };

  const validateForm = () => {
    const newErrors: Errors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.checkIn) newErrors.checkIn = "Check-in date is required";
    if (!form.checkOut) newErrors.checkOut = "Check-out date is required";
    if (!form.guests) newErrors.guests = "Number of guests is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const sendEmail = async () => {
  // Initialize EmailJS with your User ID from environment variables
  emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_USER_ID || '');
  
  const templateParams = {
    from_name: `${form.firstName} ${form.lastName}`,
    from_email: form.email,
    phone: form.phone,
    check_in: form.checkIn,
    check_out: form.checkOut,
    guests: form.guests,
    message: form.message || 'No special requests',
    to_email: 'info@lekninhouse.com' // Business owner's email
  };

  try {
    await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '', // From environment variables
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '', // From environment variables
      templateParams
    );
    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      // Save to Firestore
      await addDoc(collection(db, "inquiries"), {
        ...form,
        timestamp: new Date(),
      });

      // Send email
      const emailSent = await sendEmail();
      if (!emailSent) {
        throw new Error("Email sending failed");
      }

      alert("Inquiry sent successfully!");
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        checkIn: "",
        checkOut: "",
        guests: "",
        message: "",
      });
      setErrors({});
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to send inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  //Console logs for debugging
  console.log('EMAILJS_USER_ID:', process.env.NEXT_PUBLIC_EMAILJS_USER_ID);
console.log('EMAILJS_SERVICE_ID:', process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID);
console.log('EMAILJS_TEMPLATE_ID:', process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID);


  return (
    <section className="relative py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Watermark Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] bg-no-repeat bg-right-bottom bg-contain pointer-events-none"
        style={{ 
          backgroundImage: `url(${wavesWatermark})`,
          filter: 'sepia(100%) saturate(200%) hue-rotate(200deg) brightness(0.8)'
        }}
      />

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Information */}
          <div>
            <div className="mb-8">
              <span className="font-inter text-sm tracking-wide text-primary uppercase block mb-4">
                Get in Touch
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
                Book Your Stay
              </h2>
              <p className="font-inter text-muted-foreground text-lg leading-relaxed">
                Ready to experience the magic of Leknin House? Contact us to check availability 
                and make your reservation for an unforgettable tropical getaway.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              <Card className="p-6 border-0 bg-card/50 backdrop-blur-sm hover:shadow-soft transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-gradient-tropical">
                    <MessageCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-foreground mb-1">
                      WhatsApp
                    </h4>
                    <p className="text-muted-foreground">+94 77 123 4567</p>
                    <Button variant="link" className="p-0 h-auto font-inter text-sm text-primary">
                      Send Message
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-0 bg-card/50 backdrop-blur-sm hover:shadow-soft transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-gradient-ocean">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-foreground mb-1">
                      Call Us
                    </h4>
                    <p className="text-muted-foreground">+94 77 123 4567</p>
                    <Button variant="link" className="p-0 h-auto font-inter text-sm text-primary">
                      Call Now
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-0 bg-card/50 backdrop-blur-sm hover:shadow-soft transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-gradient-sunset">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-foreground mb-1">
                      Email
                    </h4>
                    <p className="text-muted-foreground">info@lekninhouse.com</p>
                    <Button variant="link" className="p-0 h-auto font-inter text-sm text-primary">
                      Send Email
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Quick Info */}
            <div className="mt-8 p-6 bg-gradient-hero rounded-2xl text-white">
              <h4 className="font-playfair text-xl font-bold mb-4">
                Quick Information
              </h4>
              <div className="space-y-3 font-inter text-sm">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4" />
                  <span>Mirissa, Southern Province, Sri Lanka</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4" />
                  <span>Accommodates up to 8 guests</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4" />
                  <span>Minimum 3-night stay</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <Card className="p-8 border-0 bg-card shadow-floating">
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-6">
              Inquiry Form
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="font-inter text-sm font-medium">
                    First Name *
                  </Label>
                  <Input
                    id="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="Enter your first name"
                    className="font-inter"
                    required
                  />
                  {errors.firstName && <p className="text-sm text-red-500">{errors.firstName}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="font-inter text-sm font-medium">
                    Last Name *
                  </Label>
                  <Input
                    id="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Enter your last name"
                    className="font-inter"
                    required
                  />
                  {errors.lastName && <p className="text-sm text-red-500">{errors.lastName}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-inter text-sm font-medium">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="font-inter"
                  required
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="font-inter text-sm font-medium">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="font-inter"
                  required
                />
                {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="checkIn" className="font-inter text-sm font-medium">
                    Check-in Date *
                  </Label>
                  <Input
                    id="checkIn"
                    type="date"
                    value={form.checkIn}
                    onChange={handleChange}
                    className="font-inter"
                    required
                  />
                  {errors.checkIn && <p className="text-sm text-red-500">{errors.checkIn}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkOut" className="font-inter text-sm font-medium">
                    Check-out Date *
                  </Label>
                  <Input
                    id="checkOut"
                    type="date"
                    value={form.checkOut}
                    onChange={handleChange}
                    className="font-inter"
                    required
                  />
                  {errors.checkOut && <p className="text-sm text-red-500">{errors.checkOut}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="guests" className="font-inter text-sm font-medium">
                  Number of Guests *
                </Label>
                <Input
                  id="guests"
                  type="number"
                  min="1"
                  max="8"
                  value={form.guests}
                  onChange={handleChange}
                  placeholder="How many guests?"
                  className="font-inter"
                  required
                />
                {errors.guests && <p className="text-sm text-red-500">{errors.guests}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="font-inter text-sm font-medium">
                  Special Requests
                </Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about any special requirements or requests..."
                  className="font-inter min-h-[100px]"
                />
              </div>

              <Button 
                variant="luxury" 
                size="lg" 
                className="w-full font-inter font-medium" 
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Inquiry"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};