import React from 'react';
import { COMPANY_INFO } from '../../data/constants';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  ShieldCheck, 
  Building2,
  ExternalLink
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const handleQuickContact = (e) => {
    e.preventDefault();
    toast.success('Your message has been sent to our plant office in Rampur.');
    e.target.reset();
  };

  return (
    <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Factory Location & Contact Details
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-400">
          Visit our manufacturing plant in Rampur Industrial Development Area or connect with our customer operations desk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Plant Details & Cards */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-md space-y-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-brand-600" />
              Redeem Industry Plant
            </h3>

            <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Registered Factory Address</p>
                  <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400 mt-0.5">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Telephone / WhatsApp</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {COMPANY_INFO.phones.join('  •  ')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Official Correspondences</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {COMPANY_INFO.emails.join('  •  ')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Operating Shift Hours</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {COMPANY_INFO.workingHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Dispatch Notice Card */}
          <div className="p-6 rounded-3xl bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800 text-xs space-y-2">
            <h4 className="font-bold text-brand-900 dark:text-brand-300 text-sm">
              Wholesale Sample Collection
            </h4>
            <p className="text-brand-800 dark:text-brand-400 leading-relaxed">
              Industrial buyers, cooperative dairies, and retail store chains can pick up free certified compostable film sample swatches directly from our IDA Rampur plant security office during business hours.
            </p>
          </div>

        </div>

        {/* Map Placeholder & Direct Message Form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Interactive Map Visual Placeholder */}
          <div className="rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-md bg-gray-100 dark:bg-gray-800 relative h-72 sm:h-80 flex flex-col items-center justify-center text-center p-6">
            <div className="w-14 h-14 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-lg mb-3 animate-bounce">
              <MapPin className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white">
              Plot No. 186, IDA Rampur
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 max-w-sm mt-1">
              Industrial Development Area Rampur, Near Kazipet Railway Junction, Hanumakonda, Telangana 506003
            </p>
            <a
              href="https://maps.google.com/?q=IDA+Rampur+Hanumakonda"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white dark:bg-gray-900 text-brand-600 dark:text-brand-400 border border-gray-200 dark:border-gray-700 shadow-xs hover:bg-gray-50"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Quick Contact Desk Form */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-md space-y-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Send An Enquiry To Plant Desk
            </h3>
            <form onSubmit={handleQuickContact} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="10-digit Phone"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Message or specific questions regarding bulk supplies..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-brand-600 hover:bg-brand-700 shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
