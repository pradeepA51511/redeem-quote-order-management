import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useStore } from '../../store/useStore';
import { PRODUCT_LINES } from '../../data/constants';
import toast from 'react-hot-toast';
import { 
  FileText, 
  CheckCircle, 
  Copy, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  HelpCircle,
  Truck
} from 'lucide-react';

// Validation Schema with 10-digit Indian mobile validation
const quoteSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string()
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian phone number starting with 6-9'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  city: z.string().min(2, 'City / Region is required'),
  product: z.string().min(1, 'Please select a product line'),
  size: z.string().min(1, 'Size is required'),
  quantity: z.number({ invalid_type_error: 'Quantity must be a valid number' })
    .min(1, 'Quantity must be at least 1'),
  unit: z.enum(['pieces', 'kg']),
  customPrinting: z.boolean().default(false),
  printingNotes: z.string().optional(),
  neededBy: z.string().optional(),
  notes: z.string().optional(),
});

export default function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const prefillProduct = searchParams.get('product') || 'Carry Bags';
  const addQuote = useStore((state) => state.addQuote);
  const [submittedQuote, setSubmittedQuote] = useState(null);
  const [copied, setCopied] = useState(false);

  // Selected product metadata for dynamic sizes
  const [selectedProductObj, setSelectedProductObj] = useState(
    PRODUCT_LINES.find(p => p.name === prefillProduct) || PRODUCT_LINES[0]
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      product: prefillProduct,
      size: selectedProductObj?.sizeOptions[0] || '1 kg',
      quantity: 100,
      unit: selectedProductObj?.unitDefault || 'kg',
      customPrinting: false,
      printingNotes: '',
      neededBy: '',
      notes: ''
    }
  });

  const watchProduct = watch('product');
  const watchCustomPrinting = watch('customPrinting');

  // Sync size options when product changes
  useEffect(() => {
    const found = PRODUCT_LINES.find(p => p.name === watchProduct);
    if (found) {
      setSelectedProductObj(found);
      setValue('size', found.sizeOptions[0]);
      setValue('unit', found.unitDefault);
    }
  }, [watchProduct, setValue]);

  const onSubmit = (data) => {
    try {
      const created = addQuote({
        customer: {
          name: data.name,
          phone: data.phone,
          email: data.email,
          company: data.company || '',
          city: data.city
        },
        product: data.product,
        size: data.size,
        quantity: data.quantity,
        unit: data.unit,
        customPrinting: data.customPrinting,
        printingNotes: data.printingNotes || '',
        neededBy: data.neededBy || '',
        notes: data.notes || '',
        // Initial estimated line item for admin calculation
        items: [
          {
            product: `${data.product} (${data.size})`,
            size: data.size,
            qty: data.quantity,
            rate: selectedProductObj.baseRate || 210
          }
        ],
        discount: 0,
        gst: 18,
        total: Math.round(data.quantity * (selectedProductObj.baseRate || 210) * 1.18)
      });

      setSubmittedQuote(created);
      toast.success(`Quote ${created.id} submitted successfully!`);
    } catch (err) {
      toast.error('Failed to submit quote. Please try again.');
    }
  };

  const handleCopyId = () => {
    if (submittedQuote?.id) {
      navigator.clipboard.writeText(submittedQuote.id);
      setCopied(true);
      toast.success('Quote ID copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // If quote just submitted, show Success Confirmation Screen
  if (submittedQuote) {
    return (
      <div className="py-16 max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 sm:p-10 border border-gray-200 dark:border-gray-800 shadow-xl text-center space-y-6">
          
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 mx-auto flex items-center justify-center">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
              Quote Request Received!
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Thank you, <span className="font-semibold text-gray-900 dark:text-white">{submittedQuote.customer.name}</span>. Our sales department in Hanumakonda will review your specs and send a formal quotation.
            </p>
          </div>

          {/* Tracking ID Badge with Copy button */}
          <div className="p-5 rounded-2xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-800 dark:text-brand-300">
              Your Unique Tracking Reference ID
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-3xl font-black tracking-widest text-brand-700 dark:text-brand-400 font-mono">
                {submittedQuote.id}
              </span>
              <button
                onClick={handleCopyId}
                className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-brand-300 dark:border-brand-700 hover:bg-brand-100 dark:hover:bg-brand-900 text-brand-700 dark:text-brand-300 transition-colors"
                title="Copy Reference ID"
              >
                {copied ? <CheckCircle className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              Use this ID along with your phone number (+91 {submittedQuote.customer.phone}) on our tracking portal.
            </p>
          </div>

          {/* Summary Box */}
          <div className="text-left text-xs bg-gray-50 dark:bg-gray-800/60 p-4 rounded-xl border border-gray-200 dark:border-gray-700 space-y-1.5">
            <p><span className="font-semibold">Selected Product:</span> {submittedQuote.product} ({submittedQuote.size})</p>
            <p><span className="font-semibold">Order Volume:</span> {submittedQuote.quantity} {submittedQuote.unit}</p>
            <p><span className="font-semibold">Custom Printing:</span> {submittedQuote.customPrinting ? 'Yes (Artwork requested)' : 'No (Plain)'}</p>
            <p><span className="font-semibold">Status:</span> <span className="text-blue-600 font-bold">New Request</span></p>
          </div>

          {/* Action Links */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to={`/track?id=${submittedQuote.id}&phone=${submittedQuote.customer.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-700"
            >
              <span>Track Live Status Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setSubmittedQuote(null)}
              className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Submit Another Request
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Request A Quotation
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          Fill out your packaging requirement. We provide factory-direct pricing with GST invoices and dispatch across Telangana.
        </p>
      </div>

      {/* Main Form Container */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-200 dark:border-gray-800 shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          
          {/* Section 1: Contact Information */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-gray-800 pb-2">
              <span className="w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-400 text-xs flex items-center justify-center font-bold">1</span>
              Contact & Business Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Kumar"
                  {...register('name')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
                {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  10-Digit Mobile Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-sm text-gray-400 font-medium">+91</span>
                  <input
                    type="tel"
                    placeholder="9848012345"
                    maxLength={10}
                    {...register('phone')}
                    className="w-full pl-12 pr-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>
                {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="ramesh@company.in"
                  {...register('email')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
                {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Company / Shop Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sri Balaji Supermarket"
                  {...register('company')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  City / District <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Hanumakonda / Warangal / Hyderabad"
                  {...register('city')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
                {errors.city && <p className="text-xs text-rose-500 mt-1">{errors.city.message}</p>}
              </div>
            </div>
          </div>

          {/* Section 2: Product Specifications */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-gray-800 pb-2">
              <span className="w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-400 text-xs flex items-center justify-center font-bold">2</span>
              Product & Volume Specification
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Product Category <span className="text-rose-500">*</span>
                </label>
                <select
                  {...register('product')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  {PRODUCT_LINES.map(p => (
                    <option key={p.id} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Size / Dimension Specification <span className="text-rose-500">*</span>
                </label>
                <select
                  {...register('size')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  {selectedProductObj.sizeOptions.map((sz, idx) => (
                    <option key={idx} value={sz}>{sz}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Estimated Quantity Needed <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  {...register('quantity', { valueAsNumber: true })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
                {errors.quantity && <p className="text-xs text-rose-500 mt-1">{errors.quantity.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Unit of Measure
                </label>
                <select
                  {...register('unit')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  <option value="kg">Kilograms (kg)</option>
                  <option value="pieces">Pieces / Units</option>
                </select>
              </div>
            </div>

            {/* Custom Printing Option Toggle */}
            <div className="pt-2 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('customPrinting')}
                  className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
                />
                <span className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200">
                  Require Custom Flexographic Brand Printing / Logo?
                </span>
              </label>

              {watchCustomPrinting && (
                <div className="pt-2 space-y-1">
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">
                    Printing Instructions (Color, single/both sides, artwork notes):
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2-color green & black logo on front, store contact on back"
                    {...register('printingNotes')}
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>
              )}
            </div>

            {/* Required Date & Special Instructions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Expected Delivery Needed By
                </label>
                <input
                  type="date"
                  {...register('neededBy')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Additional Notes / Thickness Requirement
                </label>
                <input
                  type="text"
                  placeholder="e.g. 45 micron thickness required, D-cut punch"
                  {...register('notes')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
            </div>

          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-600" />
              <span>We never share your contact information with 3rd parties.</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-600/30 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting Quote...' : 'Submit Quote Request'}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}
