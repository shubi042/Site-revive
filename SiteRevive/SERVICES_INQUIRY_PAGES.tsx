// TidyMate Services and Inquiry Pages
// Complete code for Services.tsx, Contact.tsx, and Inquiry.tsx

// ==================== SERVICES PAGE ====================
// client/src/pages/Services.tsx

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Sparkles, Home, Building, CheckCircle } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Airbnb Turnovers",
      description: "Professional cleaning between guest stays to ensure your property maintains 5-star ratings.",
      icon: Clock,
      features: [
        "Quick turnaround time",
        "Linen change service",
        "Guest amenity restocking",
        "Property condition reporting",
        "Same-day booking available",
      ],
      pricing: "Starting from $140 CAD",
    },
    {
      title: "Post-Construction Cleaning",
      description: "Deep cleaning services after construction or renovation projects to make your space move-in ready.",
      icon: Sparkles,
      features: [
        "Dust and debris removal",
        "Window and fixture cleaning",
        "Floor cleaning and polishing",
        "Cabinet and appliance cleaning",
        "Final inspection included",
      ],
      pricing: "Starting from $350 CAD",
    },
    {
      title: "Residential Cleaning",
      description: "Regular or one-time cleaning services for your home, tailored to your specific needs.",
      icon: Home,
      features: [
        "Customizable cleaning plans",
        "Eco-friendly products available",
        "Regular or one-time service",
        "Move-in/move-out cleaning",
        "Flexible scheduling",
      ],
      pricing: "Custom quotes available",
    },
    {
      title: "Commercial Cleaning",
      description: "Professional cleaning services for offices, retail spaces, and other commercial properties.",
      icon: Building,
      features: [
        "Daily, weekly, or monthly service",
        "Office and workspace cleaning",
        "Restroom sanitization",
        "Floor maintenance",
        "Customized service plans",
      ],
      pricing: "Starting from $900 CAD",
    },
  ];

  return (
    <div className="py-12">
      {/* Header */}
      <section className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional cleaning solutions for every need. From Airbnb turnovers to deep construction cleanup,
            we deliver exceptional results every time.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-shadow duration-300 animate-fade-in" data-testid={`service-card-${index}`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-primary" data-testid={`service-title-${index}`}>
                          {service.title}
                        </CardTitle>
                        <p className="text-lg font-semibold text-muted-foreground mt-1" data-testid={`service-pricing-${index}`}>
                          {service.pricing}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground" data-testid={`service-description-${index}`}>
                      {service.description}
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-primary">What's included:</h4>
                      <ul className="space-y-1">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-2 text-sm text-muted-foreground" data-testid={`service-feature-${index}-${featureIndex}`}>
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Getting professional cleaning services has never been easier
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up" data-testid="step-1">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Choose Your Service</h3>
              <p className="text-muted-foreground">
                Select the cleaning service that fits your needs from our comprehensive list
              </p>
            </div>

            <div className="text-center animate-slide-up" data-testid="step-2">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Book & Pay Online</h3>
              <p className="text-muted-foreground">
                Schedule your service and pay securely online through our booking system
              </p>
            </div>

            <div className="text-center animate-slide-up" data-testid="step-3">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">We Clean, You Relax</h3>
              <p className="text-muted-foreground">
                Our professional team arrives on time and delivers exceptional results
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Book Your Service?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Choose your service and schedule online in just a few clicks
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg px-8 py-4" data-testid="button-book-service">
                Book Now
              </Button>
            </Link>
            <Link href="/inquiry">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary" data-testid="button-get-quote">
                Get Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==================== CONTACT PAGE ====================
// client/src/pages/Contact.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Clock } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <div className="py-12 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get in touch with TidyMate for all your professional cleaning needs. 
            We're here to help make your space spotless.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <Mail className="w-5 h-5" />
                  <span>Email</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3">
                  For all inquiries, bookings, and support:
                </p>
                <a 
                  href="mailto:services@tidymate.ca" 
                  className="text-primary hover:underline font-medium text-lg"
                  data-testid="email-link"
                >
                  services@tidymate.ca
                </a>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <MapPin className="w-5 h-5" />
                  <span>Service Area</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We provide professional cleaning services across the region. 
                  Contact us to confirm service availability in your area.
                </p>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <Clock className="w-5 h-5" />
                  <span>Response Time</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We typically respond to all inquiries within 24 hours. 
                  For urgent requests, please mention it in your subject line.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <Card className="animate-slide-up">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">What can we help you with?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link href="/booking">
                    <Button variant="outline" className="w-full h-20 text-left flex-col items-start justify-center" data-testid="button-book-service">
                      <span className="font-semibold">Book a Service</span>
                      <span className="text-sm text-muted-foreground">Schedule and pay online</span>
                    </Button>
                  </Link>
                  
                  <Link href="/inquiry">
                    <Button variant="outline" className="w-full h-20 text-left flex-col items-start justify-center" data-testid="button-make-inquiry">
                      <span className="font-semibold">Make an Inquiry</span>
                      <span className="text-sm text-muted-foreground">Ask questions or get quotes</span>
                    </Button>
                  </Link>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="font-semibold text-primary mb-3">Common Inquiries:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Custom pricing for large properties or recurring services
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Emergency or same-day cleaning services
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Specialized cleaning requirements
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Partnership opportunities for property managers
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Professional Standards */}
            <Card className="animate-slide-up">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Our Commitment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  At TidyMate, we're committed to providing exceptional cleaning services 
                  that exceed your expectations. Our professional team is trained, insured, 
                  and dedicated to delivering results that make every space spotless.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <h4 className="font-semibold text-primary mb-2">Professional Team</h4>
                    <p className="text-sm text-muted-foreground">
                      Trained and experienced cleaning professionals
                    </p>
                  </div>
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <h4 className="font-semibold text-primary mb-2">Satisfaction Guaranteed</h4>
                    <p className="text-sm text-muted-foreground">
                      We stand behind our work with a quality guarantee
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-secondary p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-primary mb-4">
            Ready to experience the TidyMate difference?
          </h2>
          <p className="text-muted-foreground mb-6">
            Contact us today or book your service online
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="w-full sm:w-auto" data-testid="button-book-now">
                Book Now
              </Button>
            </Link>
            <a href="mailto:services@tidymate.ca">
              <Button variant="outline" size="lg" className="w-full sm:w-auto" data-testid="button-send-email">
                Send Email
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== INQUIRY PAGE ====================
// client/src/pages/Inquiry.tsx

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, CheckCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function Inquiry() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const submitInquiry = useMutation({
    mutationFn: (data: typeof formData) => 
      apiRequest("POST", "/api/inquiry", data),
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Inquiry Sent!",
        description: "We'll get back to you within 24 hours.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again or email us directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry.mutate(formData);
  };

  const inquiryTypes = [
    { value: "quote", label: "Request a Quote" },
    { value: "booking", label: "Booking Question" },
    { value: "service", label: "Service Information" },
    { value: "partnership", label: "Partnership Inquiry" },
    { value: "support", label: "Customer Support" },
    { value: "other", label: "Other" },
  ];

  if (isSubmitted) {
    return (
      <div className="py-12 min-h-screen bg-secondary flex items-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="shadow-xl">
            <CardContent className="p-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h1 className="text-3xl font-bold text-primary mb-4">
                Thank You!
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Your inquiry has been sent successfully. We'll review your message 
                and get back to you within 24 hours at {formData.email}.
              </p>
              <div className="space-y-4">
                <Button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      inquiryType: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  variant="outline"
                  data-testid="button-send-another"
                >
                  Send Another Inquiry
                </Button>
                <div className="text-sm text-muted-foreground">
                  Or email us directly at{" "}
                  <a href="mailto:services@tidymate.ca" className="text-primary hover:underline">
                    services@tidymate.ca
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 min-h-screen bg-secondary">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6">
            Make an Inquiry
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions about our services? Need a custom quote? 
            Send us your inquiry and we'll get back to you quickly.
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-primary flex items-center space-x-2">
              <MessageSquare className="w-6 h-6" />
              <span>Send Us Your Inquiry</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base font-medium">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="h-12"
                    required
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-medium">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="h-12"
                    required
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base font-medium">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(555) 123-4567"
                    className="h-12"
                    data-testid="input-phone"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inquiryType" className="text-base font-medium">Inquiry Type *</Label>
                  <Select value={formData.inquiryType} onValueChange={(value) => setFormData({ ...formData, inquiryType: value })}>
                    <SelectTrigger className="h-12" data-testid="select-inquiry-type">
                      <SelectValue placeholder="What can we help with?" />
                    </SelectTrigger>
                    <SelectContent>
                      {inquiryTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-base font-medium">Subject *</Label>
                <Input
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Brief subject line"
                  className="h-12"
                  required
                  data-testid="input-subject"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message" className="text-base font-medium">Message *</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us more about your inquiry. Include details like property size, specific requirements, preferred dates, or any questions you have..."
                  rows={6}
                  required
                  data-testid="textarea-message"
                />
              </div>

              {/* Info Box */}
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                <h3 className="font-semibold text-primary mb-2">What to include in your message:</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Property type and size (if applicable)</li>
                  <li>• Specific cleaning requirements or concerns</li>
                  <li>• Preferred dates or urgency level</li>
                  <li>• Any special circumstances or access instructions</li>
                </ul>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit"
                size="lg" 
                className="w-full h-12 text-lg"
                disabled={submitInquiry.isPending || !formData.name || !formData.email || !formData.inquiryType || !formData.subject || !formData.message}
                data-testid="button-send-inquiry"
              >
                {submitInquiry.isPending ? "Sending..." : "Send Inquiry"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                We typically respond within 24 hours. For urgent matters, 
                please email us directly at{" "}
                <a href="mailto:services@tidymate.ca" className="text-primary hover:underline">
                  services@tidymate.ca
                </a>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}