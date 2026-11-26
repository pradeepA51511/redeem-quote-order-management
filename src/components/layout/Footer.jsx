import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Leaf, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { COMPANY_INFO, PRODUCT_LINES } from '../../data/constants';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-gray-800">
          
          {/* Company Summary */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                REDEEM <span className="text-brand-400">INDUSTRY</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Pioneering 100% biodegradable and compostable packaging films, retail bags, and agricultural covers. Manufactured locally in Telangana with CPCB and ISO 17088 certifications.
            </p>
            <div className="pt-2 flex flex-col gap-1 text-xs text-brand-400 font-semibold">
              <span>✓ CPCB Compostable Certified</span>
              <span>✓ Zero Toxic Residue</span>
              <span>✓ Telangana State Green Partner</span>
            </div>
          </div>

          {/* Product Lines Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Products Catalogue
            </h3>
            <ul className="space-y-2 text-sm">
              {PRODUCT_LINES.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/request-quote?product=${encodeURIComponent(item.name)}`}
                    className="hover:text-brand-400 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-xs text-brand-500">›</span> {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products" className="text-xs font-semibold text-brand-400 hover:underline">
                  View All 8 Product Lines →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Navigation & Order Tracking */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Customer Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/request-quote" className="hover:text-brand-400 transition-colors">
                  Submit Quote Request
                </Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span>Track Status by Quote ID</span>
                  <span className="px-1.5 py-0.5 text-[10px] bg-brand-900/80 text-brand-300 rounded font-semibold">Live</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-400 transition-colors">
                  Factory Location & Maps
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-brand-400 transition-colors">
                  Staff Internal Login
                </Link>
              </li>
            </ul>
            <div className="mt-6 p-3 rounded-lg bg-gray-800/80 border border-gray-700/60 text-xs">
              <p className="font-semibold text-white mb-1">Bulk / Custom Sizing?</p>
              <p className="text-gray-400 mb-2">Speak directly with our technical production team.</p>
              <a href="tel:+918639378843" className="text-brand-400 font-bold hover:underline">
                Call: +91 86393 78843
              </a>
            </div>
          </div>

          {/* Plant & Contact Details */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Factory & Sales Office
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  {COMPANY_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <span className="text-xs">
                  {COMPANY_INFO.phones.join(' / ')}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <span className="text-xs">
                  {COMPANY_INFO.emails[0]}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand-400 shrink-0" />
                <span className="text-xs text-gray-400">
                  {COMPANY_INFO.workingHours}
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>
            © {new Date().getFullYear()} Redeem Industry. All rights reserved. Built as an industrial internship management portal.
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <CheckCircle className="w-3.5 h-3.5" /> Made in Telangana, India
            </span>
            <span>•</span>
            <Link to="/admin/login" className="hover:text-gray-300">
              Employee Portal
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
