import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Leaf, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Recycle, 
  Award, 
  Clock, 
  Factory, 
  Users, 
  TreePine,
  PhoneCall
} from 'lucide-react';
import { PRODUCT_LINES, COMPANY_INFO } from '../../data/constants';

export default function HomePage() {
  const stats = [
    { value: '100%', label: 'Compostable', desc: 'CPCB and ISO 17088 certified bio-polymers' },
    { value: '180', label: 'Days in Soil', desc: 'Naturally degrades without toxic residues' },
    { value: '500K+', label: 'Bags Monthly', desc: 'Active production volume capacity in Rampur' },
    { value: '250+', label: 'Retailers & Co-ops', desc: 'Trusted across Telangana and South India' },
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: 'CPCB Government Certified',
      text: 'Compliant with Central Pollution Control Board and Telangana State Pollution Control Board environmental regulations.'
    },
    {
      icon: Recycle,
      title: 'Zero Plastic Residue',
      text: 'Made exclusively from corn-starch and bio-resin polymers that break down into organic biomass and water.'
    },
    {
      icon: Factory,
      title: 'Direct Manufacturer Pricing',
      text: 'Factory direct quotes with no middlemen markups, from small batch testing (50 kg) to high-volume container shipments.'
    },
    {
      icon: Clock,
      title: '7-10 Days Fast Dispatch',
      text: 'Rapid precision extrusion, flexographic custom printing, and secure transport directly to your shop or warehouse.'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-950 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-800 dark:text-brand-300 text-xs font-semibold uppercase tracking-wider border border-brand-200 dark:border-brand-800">
                <Sparkles className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
                <span>Next-Gen Biodegradable Manufacturing</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-[1.15]">
                Eco-conscious packaging, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-emerald-500">
                  made in Telangana.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Replace hazardous single-use plastics with certified compostable carry bags, packing covers, milk pouches, and agricultural nursery sheets. Customized printing and wholesale quantities produced in Hanumakonda.
              </p>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/request-quote"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-600/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Request A Wholesale Quote</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/track"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-all"
                >
                  <span>Track Existing Quote</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-500 dark:text-gray-400 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-brand-400" /> 100% CPCB Approved
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-brand-400" /> Free Sample Swatches
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-brand-400" /> Pan-Telangana Delivery
                </span>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 group">
                <img
                  src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
                  alt="Redeem Industry Biodegradable Bags"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                      Rampur Production Plant
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Certified Plant
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Bio-Resin High-Tear Polymers
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Heavy load endurance tested up to 15 kg for modern grocery, textiles, and milk distribution.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Impact Counters & Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-brand-800 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-brand-700/60">
            {stats.map((stat, i) => (
              <div key={i} className={`text-center ${i !== 0 ? 'pt-6 sm:pt-0 sm:pl-8' : ''}`}>
                <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-base font-bold text-brand-200 mb-1">
                  {stat.label}
                </p>
                <p className="text-xs text-brand-100/80 leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Lines Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            Certified Manufacturing Portfolio
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Our 8 Biodegradable Product Lines
          </h3>
          <p className="text-base text-gray-600 dark:text-gray-400">
            From everyday kirana grocery bags to heavy-duty agricultural nursery covers, explore certified alternatives tailored to your business specs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT_LINES.map((product) => (
            <div
              key={product.id}
              className="group rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-white/95 dark:bg-gray-900/95 text-brand-700 dark:text-brand-400 shadow-xs backdrop-blur-xs">
                      {product.badge}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-xs font-semibold text-brand-700 dark:text-brand-400 mt-1">
                    Available: {product.sizes}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 line-clamp-3 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <Link
                  to={`/request-quote?product=${encodeURIComponent(product.name)}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/60 hover:bg-brand-600 hover:text-white transition-colors"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 dark:text-brand-400 hover:underline"
          >
            <span>Explore Comprehensive Technical Specifications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 dark:bg-gray-900/40 py-20 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Why Retailers Partner With Us
            </h2>
            <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              Built for Telangana's Greener Tomorrow
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              We combine scientific polymer engineering with direct factory responsiveness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-xs hover:border-brand-500 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ready To Transition CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-600 to-brand-800 p-8 sm:p-14 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to replace plastic with certified compostable bags?
            </h3>
            <p className="text-base text-brand-100">
              Get an accurate quotation within 24 hours. Custom sizing, flexographic brand printing, and transparent GST invoicing.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/request-quote"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-white text-brand-800 hover:bg-brand-50 shadow-lg transition-transform hover:scale-105"
              >
                Request Quotation Now
              </Link>
              <a
                href="tel:+918639378843"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white border border-brand-300 hover:bg-brand-700/60 transition-colors"
              >
                <PhoneCall className="w-5 h-5" />
                <span>Call: +91 86393 78843</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
