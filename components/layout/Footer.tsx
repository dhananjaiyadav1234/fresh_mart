import Link from 'next/link';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const quickLinks = ['Shop All', 'Weekly Deals', 'New Arrivals', 'Best Sellers', 'About Us', 'Careers'];
const departments = ['Fruits & Vegetables', 'Dairy & Eggs', 'Meat & Seafood', 'Bakery', 'Snacks', 'Beverages'];

export default function Footer() {
  return (
    <footer id="contact" style={{ backgroundColor: '#3b2a1a' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-0.5 mb-4">
              <span className="font-display text-2xl font-bold italic text-[#2d9f5c]">Fresh</span>
              <span className="font-display text-2xl font-black text-white">Mart</span>
              <span className="w-2 h-2 rounded-full ml-0.5 mb-1 inline-block bg-[#f5c842]" />
            </Link>
            <p className="text-sm text-amber-100/70 leading-relaxed mb-6">
              Farm Fresh, Delivered Fresh. FreshMart was founded in 2019 with a simple mission: make farm-fresh groceries accessible to every home. We partner with 200+ local farms across India.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={`Social link ${i + 1}`}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2d9f5c] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-5 text-[#f5c842]">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-amber-100/70 hover:text-white transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-display font-bold text-lg mb-5 text-[#f5c842]">Departments</h3>
            <ul className="space-y-3">
              {departments.map((dept) => (
                <li key={dept}>
                  <Link
                    href="/shop"
                    className="text-sm text-amber-100/70 hover:text-white transition-colors"
                  >
                    {dept}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-5 text-[#f5c842]">Contact Us</h3>
            <ul className="space-y-3 text-sm text-amber-100/70">
              <li>📍 FreshMart HQ, Koramangala, Bangalore - 560034</li>
              <li>📞 1800-100-FRESH (toll free)</li>
              <li>✉️ support@freshmart.in</li>
              <li>🕐 Mon–Sat: 9am–9pm IST</li>
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs text-amber-100/60 mb-1">Download our app</p>
              <div className="flex gap-2">
                <span className="text-xs bg-white/10 px-3 py-1.5 rounded-lg hover:bg-white/20 cursor-pointer transition-colors">
                  🍎 App Store
                </span>
                <span className="text-xs bg-white/10 px-3 py-1.5 rounded-lg hover:bg-white/20 cursor-pointer transition-colors">
                  🤖 Play Store
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-amber-100/50">
            © 2025 FreshMart India Pvt. Ltd. All rights reserved. | Privacy Policy | Terms of Service | Refund Policy
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-amber-100/50 mr-2">Secure Payments:</span>
            {/* Payment icons */}
            {['Visa', 'Mastercard', 'UPI', 'PhonePe'].map((payment) => (
              <span
                key={payment}
                className="text-xs bg-white/10 px-2.5 py-1 rounded font-semibold"
              >
                {payment}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
