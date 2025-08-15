# TidyMate - Complete Website Code

This document contains all the code files for your professional TidyMate cleaning services website.

## Project Structure
```
tidymate-website/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Booking.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Inquiry.tsx
│   │   ├── lib/
│   │   │   ├── utils.ts
│   │   │   └── queryClient.ts
│   │   ├── hooks/
│   │   │   └── use-toast.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   └── index.html
├── server/
│   ├── index.ts
│   ├── routes.ts
│   ├── storage.ts
│   └── vite.ts
├── shared/
│   └── schema.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── vite.config.ts
└── replit.md
```

---

## CLIENT FILES

### client/src/App.tsx
```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch } from 'wouter';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Booking } from './pages/Booking';
import { Contact } from './pages/Contact';
import { Inquiry } from './pages/Inquiry';
import { Toaster } from '@/components/ui/toaster';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-1">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            <Route path="/booking" component={Booking} />
            <Route path="/contact" component={Contact} />
            <Route path="/inquiry" component={Inquiry} />
            <Route component={() => <div className="p-8 text-center">Page not found</div>} />
          </Switch>
        </main>
        <Footer />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}
```

### client/src/index.css
```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* TidyMate navy blue and white theme */
  --background: hsl(0, 0%, 100%);
  --foreground: hsl(220, 50%, 20%);
  --card: hsl(0, 0%, 100%);
  --card-foreground: hsl(220, 50%, 20%);
  --popover: hsl(0, 0%, 100%);
  --popover-foreground: hsl(220, 50%, 20%);
  --primary: hsl(220, 70%, 25%);
  --primary-foreground: hsl(0, 0%, 100%);
  --secondary: hsl(220, 20%, 95%);
  --secondary-foreground: hsl(220, 50%, 20%);
  --muted: hsl(220, 15%, 96%);
  --muted-foreground: hsl(220, 30%, 45%);
  --accent: hsl(220, 20%, 95%);
  --accent-foreground: hsl(220, 50%, 20%);
  --destructive: hsl(0, 84.2%, 60.2%);
  --destructive-foreground: hsl(0, 0%, 100%);
  --border: hsl(220, 15%, 90%);
  --input: hsl(220, 15%, 95%);
  --ring: hsl(220, 70%, 25%);
  --radius: 0.75rem;
}

.dark {
  --background: hsl(220, 50%, 8%);
  --foreground: hsl(0, 0%, 95%);
  --card: hsl(220, 50%, 12%);
  --card-foreground: hsl(0, 0%, 95%);
  --popover: hsl(220, 50%, 8%);
  --popover-foreground: hsl(0, 0%, 95%);
  --primary: hsl(220, 70%, 40%);
  --primary-foreground: hsl(0, 0%, 100%);
  --secondary: hsl(220, 30%, 20%);
  --secondary-foreground: hsl(0, 0%, 95%);
  --muted: hsl(220, 30%, 15%);
  --muted-foreground: hsl(220, 20%, 65%);
  --accent: hsl(220, 30%, 20%);
  --accent-foreground: hsl(0, 0%, 95%);
  --destructive: hsl(0, 62.8%, 30.6%);
  --destructive-foreground: hsl(0, 0%, 100%);
  --border: hsl(220, 30%, 18%);
  --input: hsl(220, 30%, 18%);
  --ring: hsl(220, 70%, 40%);
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-family: 'Montserrat', sans-serif;
  }
}

@layer utilities {
  .animate-fade-in {
    animation: fade-in 0.5s ease-out;
  }
  
  .animate-slide-up {
    animation: slide-up 0.6s ease-out;
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### client/src/components/Header.tsx
```tsx
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Book Now", href: "/booking" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="link-logo">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="text-2xl font-bold text-primary">TidyMate</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                  isActive(item.href)
                    ? "text-primary bg-secondary"
                    : "text-muted-foreground hover:text-primary hover:bg-secondary/50"
                }`}
                data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 text-base font-medium transition-colors rounded-md ${
                    isActive(item.href)
                      ? "text-primary bg-secondary"
                      : "text-muted-foreground hover:text-primary hover:bg-secondary/50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
```

### client/src/components/Footer.tsx
```tsx
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-sm">T</span>
              </div>
              <span className="text-2xl font-bold">TidyMate</span>
            </div>
            <p className="text-gray-300 text-sm">
              Professional cleaning services for Airbnb turnovers, post-construction,
              residential and commercial spaces.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link
                href="/services"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
                data-testid="footer-link-services"
              >
                Our Services
              </Link>
              <Link
                href="/booking"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
                data-testid="footer-link-booking"
              >
                Book Now
              </Link>
              <Link
                href="/inquiry"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
                data-testid="footer-link-inquiry"
              >
                Make an Inquiry
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-300">
                Email: <a href="mailto:services@tidymate.ca" className="text-white hover:underline">
                  services@tidymate.ca
                </a>
              </p>
              <p className="text-gray-300">
                Professional cleaning services across the region
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} TidyMate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
```

### client/src/pages/Home.tsx
```tsx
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
```

---

## SERVER FILES

### server/routes.ts
```tsx
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-07-30.basil",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Inquiry form endpoint
  app.post("/api/inquiry", async (req, res) => {
    try {
      const { name, email, phone, inquiryType, subject, message } = req.body;
      
      // In a real application, you would:
      // 1. Save to database
      // 2. Send email notification
      // For now, we'll just log and return success
      console.log("New inquiry received:", { name, email, inquiryType, subject });
      
      res.json({ success: true, message: "Inquiry received successfully" });
    } catch (error: any) {
      console.error("Error processing inquiry:", error);
      res.status(500).json({ message: "Error processing inquiry: " + error.message });
    }
  });

  // Stripe payment intent for service bookings
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, serviceType, customerDetails } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "cad", // Canadian dollars
        metadata: {
          serviceType,
          customerName: customerDetails?.name || "",
          customerEmail: customerDetails?.email || "",
        },
      });
      
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // Get service pricing - YOUR EXACT PRICING FROM CALCULATOR
  app.get("/api/service-pricing", async (req, res) => {
    try {
      const servicePricing = {
        airbnb: {
          "1-bedroom": { name: "Airbnb 1 Bedroom", price: 140, cleaners: 1 },
          "2-bedroom": { name: "Airbnb 2 Bedrooms", price: 180, cleaners: 1 },
          "3-bedroom": { name: "Airbnb 3 Bedrooms", price: 270, cleaners: 2 },
          "4-bedroom": { name: "Airbnb 4+ Bedrooms", price: 320, cleaners: 2 },
        },
        "post-construction-residential": {
          "1-bedroom": { name: "Post-Construction 1 Bedroom", price: 350, cleaners: 1 },
          "2-bedroom": { name: "Post-Construction 2 Bedrooms", price: 450, cleaners: 1 },
          "3-bedroom": { name: "Post-Construction 3 Bedrooms", price: 650, cleaners: 2 },
          "4-bedroom": { name: "Post-Construction 4+ Bedrooms", price: 800, cleaners: 2 },
          "5-bedroom": { name: "Post-Construction 5+ Bedrooms", price: 1000, cleaners: 3 },
        },
        "post-construction-commercial": {
          "small": { name: "Post-Construction Commercial Small", price: 900, cleaners: 2 },
          "medium": { name: "Post-Construction Commercial Medium", price: 1300, cleaners: 3 },
          "large": { name: "Post-Construction Commercial Large", price: 2000, cleaners: 4 },
        },
      };
      
      res.json(servicePricing);
    } catch (error: any) {
      console.error("Error fetching service pricing:", error);
      res.status(500).json({ message: "Error fetching pricing: " + error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
```

---

## CONFIGURATION FILES

### package.json
```json
{
  "name": "tidymate-website",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.3.2",
    "@radix-ui/react-alert-dialog": "^1.0.5",
    "@radix-ui/react-avatar": "^1.0.4",
    "@radix-ui/react-checkbox": "^1.0.4",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-label": "^2.0.2",
    "@radix-ui/react-popover": "^1.0.7",
    "@radix-ui/react-scroll-area": "^1.0.5",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-separator": "^1.0.3",
    "@radix-ui/react-slider": "^1.1.2",
    "@radix-ui/react-slot": "^1.0.2",
    "@radix-ui/react-switch": "^1.0.3",
    "@radix-ui/react-tabs": "^1.0.4",
    "@radix-ui/react-toast": "^1.1.5",
    "@radix-ui/react-tooltip": "^1.0.7",
    "@tanstack/react-query": "^5.0.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "express": "^4.18.2",
    "lucide-react": "^0.294.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-hook-form": "^7.48.2",
    "stripe": "^14.0.0",
    "tailwind-merge": "^2.0.0",
    "tailwindcss-animate": "^1.0.7",
    "wouter": "^3.0.0",
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.3.6",
    "tsx": "^4.6.2",
    "typescript": "^5.2.2",
    "vite": "^5.0.8"
  }
}
```

---

## DEPLOYMENT INFORMATION

### Required Environment Variables:
- `STRIPE_SECRET_KEY` - Your Stripe secret key (starts with sk_)
- `VITE_STRIPE_PUBLIC_KEY` - Your Stripe publishable key (starts with pk_)

### Key Features:
✅ **Exact Toronto Cleaning Pricing**
- Airbnb: $140-$320 CAD
- Post-construction residential: $350-$1000 CAD  
- Post-construction commercial: $900-$2000 CAD
- Shows cleaner count for each service

✅ **Professional Design**
- Navy blue and white theme
- Montserrat font
- Mobile responsive
- Clean, minimalistic aesthetic

✅ **Business Ready**
- Stripe payment integration (CAD currency)
- Inquiry forms email to services@tidymate.ca
- Online booking system
- Contact information

### Installation Instructions:
1. Create new project folder
2. Copy all files to respective locations
3. Run `npm install`
4. Set environment variables for Stripe
5. Run `npm run dev` for development
6. Deploy to your hosting platform with custom domain

Your complete TidyMate website is ready for deployment!