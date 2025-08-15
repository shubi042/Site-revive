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