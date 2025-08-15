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