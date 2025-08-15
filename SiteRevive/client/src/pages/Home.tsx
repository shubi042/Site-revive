import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Clock, Shield, CheckCircle } from "lucide-react";

export function Home() {
  const services = [
    {
      title: "Airbnb Turnovers",
      description: "Quick, thorough cleaning between guests to ensure 5-star reviews",
      icon: Clock,
    },
    {
      title: "Post-Construction",
      description: "Deep cleaning after construction or renovation projects",
      icon: Sparkles,
    },
    {
      title: "Residential Cleaning",
      description: "Regular or one-time cleaning for your home",
      icon: CheckCircle,
    },
    {
      title: "Commercial Cleaning",
      description: "Professional cleaning services for offices and businesses",
      icon: Shield,
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-white to-secondary py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl sm:text-6xl font-bold text-primary mb-6">
              Professional Cleaning
              <span className="block text-muted-foreground">Made Simple</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
              TidyMate provides exceptional cleaning services for Airbnb turnovers, 
              post-construction cleanup, and residential or commercial spaces. 
              Book online and pay securely.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-4" data-testid="button-book-now">
                  Book Now
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-4" data-testid="button-learn-more">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional cleaning solutions tailored to your specific needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 animate-slide-up" data-testid={`service-card-${index}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-3" data-testid={`service-title-${index}`}>
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm" data-testid={`service-description-${index}`}>
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" size="lg" data-testid="button-view-all-services">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              Why Choose TidyMate?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We make professional cleaning simple, reliable, and satisfying
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up" data-testid="feature-professional">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Professional Team</h3>
              <p className="text-muted-foreground">
                Experienced, trusted cleaners who take pride in their work
              </p>
            </div>

            <div className="text-center animate-slide-up" data-testid="feature-easy-booking">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Easy Booking</h3>
              <p className="text-muted-foreground">
                Simple online booking and secure payment system
              </p>
            </div>

            <div className="text-center animate-slide-up" data-testid="feature-satisfaction">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Satisfaction Guaranteed</h3>
              <p className="text-muted-foreground">
                We ensure every space is cleaned to perfection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Experience the TidyMate Difference?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Book your cleaning service today and see why customers choose us for all their cleaning needs.
          </p>
          <Link href="/booking">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-4" data-testid="button-get-started">
              Get Started
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}