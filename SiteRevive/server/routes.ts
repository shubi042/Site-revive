import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import Stripe from "stripe";

const stripeSecret = process.env.STRIPE_SECRET_KEY;
let stripe: Stripe | null = null;
if (stripeSecret) {
  stripe = new Stripe(stripeSecret, {
    apiVersion: "2023-10-16",
  });
} else {
  console.warn('STRIPE_SECRET_KEY not set. Payment endpoints will be disabled.');
}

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
      if (!stripe) {
        return res.status(503).json({ message: "Payments are not configured on this server" });
      }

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

  // Get service pricing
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
          small: { name: "Post-Construction Non-Residential Small", price: 900, cleaners: 2 },
          medium: { name: "Post-Construction Non-Residential Medium", price: 1300, cleaners: 3 },
          large: { name: "Post-Construction Non-Residential Large", price: 2000, cleaners: 4 },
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
