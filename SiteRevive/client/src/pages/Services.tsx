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
      pricing: "Starting from $80",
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
      pricing: "Custom quotes",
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
      pricing: "Starting from $60",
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
      pricing: "Custom quotes",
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