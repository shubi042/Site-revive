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