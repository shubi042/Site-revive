// TidyMate Booking Page - WITH YOUR EXACT PRICING FROM CALCULATOR
// This file contains the complete booking page with your Toronto cleaning profit calculator pricing

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, DollarSign } from "lucide-react";

export function Booking() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [currentPrice, setCurrentPrice] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    date: "",
    time: "",
    specialInstructions: "",
  });

  // YOUR EXACT PRICING FROM TORONTO CLEANING PROFIT CALCULATOR
  const services = {
    airbnb: {
      name: "Airbnb Turnover",
      sizes: {
        "1-bedroom": { name: "1 Bedroom", price: 140, cleaners: 1 },
        "2-bedroom": { name: "2 Bedrooms", price: 180, cleaners: 1 },
        "3-bedroom": { name: "3 Bedrooms", price: 270, cleaners: 2 },
        "4-bedroom": { name: "4+ Bedrooms", price: 320, cleaners: 2 },
      }
    },
    "post-construction-residential": {
      name: "Post-Construction Residential",
      sizes: {
        "1-bedroom": { name: "1 Bedroom", price: 350, cleaners: 1 },
        "2-bedroom": { name: "2 Bedrooms", price: 450, cleaners: 1 },
        "3-bedroom": { name: "3 Bedrooms", price: 650, cleaners: 2 },
        "4-bedroom": { name: "4+ Bedrooms", price: 800, cleaners: 2 },
        "5-bedroom": { name: "5+ Bedrooms", price: 1000, cleaners: 3 },
      }
    },
    "post-construction-commercial": {
      name: "Post-Construction Commercial",
      sizes: {
        "small": { name: "Small Space", price: 900, cleaners: 2 },
        "medium": { name: "Medium Space", price: 1300, cleaners: 3 },
        "large": { name: "Large Space", price: 2000, cleaners: 4 },
      }
    },
  };

  const handleServiceChange = (serviceId: string) => {
    setSelectedService(serviceId);
    setSelectedSize("");
    setCurrentPrice(0);
  };

  const handleSizeChange = (sizeId: string) => {
    setSelectedSize(sizeId);
    if (selectedService && services[selectedService as keyof typeof services]) {
      const service = services[selectedService as keyof typeof services];
      const size = service.sizes[sizeId as keyof typeof service.sizes] as { name: string; price: number; cleaners: number };
      setCurrentPrice(size.price);
    }
  };

  return (
    <div className="py-12 min-h-screen bg-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6">
            Book Your Service
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select your cleaning service and schedule online. Secure payment processing available.
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-primary flex items-center space-x-2">
              <Calendar className="w-6 h-6" />
              <span>Service Booking</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Service Selection */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="service" className="text-base font-medium">Select Service *</Label>
                <Select value={selectedService} onValueChange={handleServiceChange}>
                  <SelectTrigger className="h-12" data-testid="select-service">
                    <SelectValue placeholder="Choose your cleaning service" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(services).map(([id, service]) => (
                      <SelectItem key={id} value={id}>
                        {service.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Size Selection */}
              {selectedService && (
                <div className="space-y-2">
                  <Label htmlFor="size" className="text-base font-medium">Select Size *</Label>
                  <Select value={selectedSize} onValueChange={handleSizeChange}>
                    <SelectTrigger className="h-12" data-testid="select-size">
                      <SelectValue placeholder="Choose property/space size" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(services[selectedService as keyof typeof services].sizes).map(([id, size]) => (
                        <SelectItem key={id} value={id}>
                          {size.name} - ${size.price} CAD ({size.cleaners} cleaner{size.cleaners > 1 ? 's' : ''})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Price Display */}
              {currentPrice > 0 && (
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Service Price:</span>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-5 h-5 text-primary" />
                      <span className="text-2xl font-bold text-primary">{currentPrice}</span>
                      <span className="text-sm text-muted-foreground">CAD</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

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
                <Label htmlFor="address" className="text-base font-medium">Service Address *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Property address"
                  className="h-12"
                  data-testid="input-address"
                />
              </div>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-base font-medium">Preferred Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="h-12"
                  data-testid="input-date"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time" className="text-base font-medium">Preferred Time</Label>
                <Select value={formData.time} onValueChange={(value) => setFormData({ ...formData, time: value })}>
                  <SelectTrigger className="h-12" data-testid="select-time">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (8AM - 12PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12PM - 5PM)</SelectItem>
                    <SelectItem value="evening">Evening (5PM - 8PM)</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Special Instructions */}
            <div className="space-y-2">
              <Label htmlFor="instructions" className="text-base font-medium">Special Instructions</Label>
              <Textarea
                id="instructions"
                value={formData.specialInstructions}
                onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
                placeholder="Any specific requirements or instructions for the cleaning service..."
                rows={4}
                data-testid="textarea-instructions"
              />
            </div>

            {/* Pricing Notice */}
            <div className="bg-secondary p-4 rounded-lg">
              <p className="text-sm text-muted-foreground text-center">
                * Final pricing will be confirmed based on your specific requirements. 
                You'll be able to review and approve the total cost before payment.
              </p>
            </div>

            {/* Submit Button */}
            <Button 
              size="lg" 
              className="w-full h-12 text-lg"
              disabled={!selectedService || !selectedSize || !formData.name || !formData.email || !formData.address || !formData.date}
              data-testid="button-continue-payment"
            >
              {currentPrice > 0 ? `Continue to Payment ($${currentPrice} CAD)` : 'Continue to Payment'}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              By proceeding, you agree to our terms of service. Payment is processed securely through Stripe.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}