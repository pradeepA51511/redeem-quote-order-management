import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_LINES } from '../../data/constants';
import { ArrowRight, Check, Sparkles, Filter, Package } from 'lucide-react';

export default function ProductsPage() {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const categories = ['All', 'Carry Bags', 'Packing Covers', 'Milk Pouches', 'Shopping Mall Covers', 'Jute Bags', 'Garbage Covers', 'Nursery Covers', 'Kirana Packing Covers'];

  const filteredProducts = selectedFilter === 'All'
    ? PRODUCT_LINES
    : PRODUCT_LINES.filter(p => p.category === selectedFilter);

  return (
    <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-800 dark:text-brand-300 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CPCB Certified Catalogue</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Biodegradable Packaging Products
        </h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
          Engineered from renewable starches and biodegradable polymers. Choose from 8 certified industrial, retail, and agricultural categories.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedFilter === cat
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="rounded-3xl bg-white dark:bg-gray-900 border border-gray-200/90 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
          >
            <div>
              {/* Image & Badge */}
              <div className="relative h-56 bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 dark:bg-gray-900/95 text-brand-700 dark:text-brand-300 shadow-sm backdrop-blur-xs">
                    {product.badge}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {product.name}
                  </h3>
                  <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-1">
                    Standard Sizes: {product.sizes}
                  </p>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {product.description}
                </p>

                {/* Key Features Bullet Points */}
                <div className="pt-2 border-t border-gray-100 dark:border-gray-800 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    Key Features:
                  </p>
                  <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-6 pt-0">
              <Link
                to={`/request-quote?product=${encodeURIComponent(product.name)}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm shadow-brand-600/30 transition-all active:scale-95"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        ))}
      </div>

      {/* Custom Specification Banner */}
      <div className="rounded-2xl p-8 bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800 text-center space-y-3">
        <h4 className="text-lg font-bold text-brand-900 dark:text-brand-200">
          Need custom micron thickness, specialized masterbatch colors, or D-Cut punches?
        </h4>
        <p className="text-xs sm:text-sm text-brand-800 dark:text-brand-300 max-w-2xl mx-auto">
          Our engineering plant in Rampur, Hanumakonda can extrude custom width films tailored to your automated packaging lines.
        </p>
        <div className="pt-2">
          <Link
            to="/request-quote"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-brand-600 text-white hover:bg-brand-700 transition-colors"
          >
            <span>Specify Custom Specs on Quote Form</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

    </div>
  );
}
