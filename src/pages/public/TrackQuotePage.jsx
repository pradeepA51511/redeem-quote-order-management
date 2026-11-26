import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { ORDER_STATUSES, TIMELINE_STEPS } from '../../data/constants';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/formatters';
import { 
  Search, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Package, 
  ArrowRight, 
  PhoneCall, 
  FileText,
  Building2,
  Calendar
} from 'lucide-react';

export default function TrackQuotePage() {
  const [searchParams] = useSearchParams();
  const quotes = useStore((state) => state.quotes);

  const [searchId, setSearchId] = useState(searchParams.get('id') || '');
  const [searchPhone, setSearchPhone] = useState(searchParams.get('phone') || '');
  const [searched, setSearched] = useState(false);
  const [matchedQuote, setMatchedQuote] = useState(null);

  useEffect(() => {
    if (searchParams.get('id') && searchParams.get('phone')) {
      handleSearch(searchParams.get('id'), searchParams.get('phone'));
    }
  }, [searchParams]);

  const handleSearch = (idToSearch = searchId, phoneToSearch = searchPhone) => {
    setSearched(true);
    const cleanId = idToSearch.trim().toUpperCase();
    const cleanPhone = phoneToSearch.trim().replace(/\D/g, '');

    const found = quotes.find(q => {
      const matchId = q.id.toUpperCase() === cleanId;
      const matchPhone = q.customer.phone.replace(/\D/g, '').endsWith(cleanPhone) || 
                         cleanPhone.endsWith(q.customer.phone.replace(/\D/g, ''));
      return matchId && matchPhone;
    });

    setMatchedQuote(found || null);
  };

  const getStepIndex = (status) => {
    if (status === 'Rejected') return -1;
    return TIMELINE_STEPS.indexOf(status);
  };

  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Track Your Quote & Order Status
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
          Enter your Quote Reference ID (e.g. RQ-0001) along with your 10-digit registered phone number.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 shadow-md">
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Quote Reference ID
            </label>
            <input
              type="text"
              placeholder="e.g. RQ-0001"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 uppercase outline-none font-mono"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Registered Phone Number
            </label>
            <input
              type="tel"
              placeholder="e.g. 9848012345"
              value={searchPhone}
              onChange={(e) => setSearchPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <div className="sm:col-span-1 flex items-end">
            <button
              onClick={() => handleSearch()}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-700 transition-colors flex items-center justify-center gap-2 shadow-sm shadow-brand-600/30"
            >
              <Search className="w-4 h-4" />
              <span>Track</span>
            </button>
          </div>
        </div>

        {/* Quick Demo Hint */}
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500">
          <span>Testing Demo? Try Quote: <button onClick={() => { setSearchId('RQ-0001'); setSearchPhone('9848012345'); }} className="text-brand-600 dark:text-brand-400 font-bold underline">RQ-0001 / 9848012345</button></span>
          <span>Or: <button onClick={() => { setSearchId('RQ-0013'); setSearchPhone('9440187654'); }} className="text-brand-600 dark:text-brand-400 font-bold underline">RQ-0013 / 9440187654</button></span>
        </div>
      </div>

      {/* Result Section */}
      {searched && !matchedQuote && (
        <div className="rounded-3xl p-8 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
          <h3 className="text-lg font-bold text-rose-900 dark:text-rose-200">
            No Quotation Found
          </h3>
          <p className="text-xs text-rose-700 dark:text-rose-300 max-w-md mx-auto">
            We couldn't locate a quote matching Reference <span className="font-mono font-bold">{searchId}</span> with phone number <span className="font-mono font-bold">{searchPhone}</span>. Please verify your details or contact our factory sales desk.
          </p>
        </div>
      )}

      {matchedQuote && (
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden space-y-8 p-6 sm:p-10">
          
          {/* Top Info Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-gray-800">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-black font-mono text-gray-900 dark:text-white">
                  {matchedQuote.id}
                </h2>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  ORDER_STATUSES.find(s => s.id === matchedQuote.status)?.color || 'bg-gray-100 text-gray-800'
                }`}>
                  {matchedQuote.status}
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Requested on {formatDate(matchedQuote.createdAt)} • Last Updated {formatDateTime(matchedQuote.updatedAt)}
              </p>
            </div>

            {/* Quoted Amount Display if available */}
            {matchedQuote.total > 0 ? (
              <div className="sm:text-right">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Approved Quoted Total (Inc. 18% GST)
                </p>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-600 dark:text-brand-400">
                  {formatCurrency(matchedQuote.total)}
                </p>
              </div>
            ) : (
              <div className="sm:text-right">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Commercial Pricing
                </p>
                <p className="text-sm font-bold text-amber-600 dark:text-amber-400">
                  Under Estimation by Sales Desk
                </p>
              </div>
            )}
          </div>

          {/* Stepper / Timeline Progress Bar */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Order Fulfillment Lifecycle
            </h3>

            {matchedQuote.status === 'Rejected' ? (
              <div className="p-4 rounded-2xl bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>This quotation request could not be fulfilled or was rejected. Contact sales desk for alternative sizes.</span>
              </div>
            ) : (
              <div className="relative">
                {/* Horizontal progress bar line */}
                <div className="hidden sm:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0" />
                
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative z-10">
                  {TIMELINE_STEPS.map((step, idx) => {
                    const currentIdx = getStepIndex(matchedQuote.status);
                    const isDone = idx <= currentIdx;
                    const isCurrent = idx === currentIdx;

                    return (
                      <div key={step} className="flex sm:flex-col items-center gap-3 sm:gap-2 sm:text-center">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-colors shrink-0 ${
                          isDone 
                            ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30' 
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-400 border border-gray-300 dark:border-gray-700'
                        }`}>
                          {isDone ? <CheckCircle className="w-5 h-5" /> : idx + 1}
                        </div>
                        <div>
                          <p className={`text-xs font-bold ${isCurrent ? 'text-brand-600 dark:text-brand-400' : isDone ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
                            {step}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Detailed Specifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100 dark:border-gray-800 text-xs">
            
            {/* Customer Details */}
            <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700 space-y-2">
              <h4 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2 mb-3">
                <Building2 className="w-4 h-4 text-brand-600" />
                Customer & Destination
              </h4>
              <p><span className="text-gray-500">Contact Person:</span> <strong className="text-gray-900 dark:text-white">{matchedQuote.customer.name}</strong></p>
              {matchedQuote.customer.company && (
                <p><span className="text-gray-500">Enterprise:</span> <strong className="text-gray-900 dark:text-white">{matchedQuote.customer.company}</strong></p>
              )}
              <p><span className="text-gray-500">Phone:</span> +91 {matchedQuote.customer.phone}</p>
              <p><span className="text-gray-500">Destination City:</span> {matchedQuote.customer.city}, Telangana</p>
            </div>

            {/* Product Requirement */}
            <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700 space-y-2">
              <h4 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2 mb-3">
                <Package className="w-4 h-4 text-brand-600" />
                Specification Summary
              </h4>
              <p><span className="text-gray-500">Category:</span> <strong className="text-gray-900 dark:text-white">{matchedQuote.product}</strong></p>
              <p><span className="text-gray-500">Selected Size:</span> {matchedQuote.size}</p>
              <p><span className="text-gray-500">Ordered Volume:</span> {matchedQuote.quantity} {matchedQuote.unit}</p>
              <p><span className="text-gray-500">Flexo Printing:</span> {matchedQuote.customPrinting ? `Yes - ${matchedQuote.printingNotes || 'Custom'}` : 'Plain'}</p>
              {matchedQuote.neededBy && (
                <p><span className="text-gray-500">Target Delivery:</span> {formatDate(matchedQuote.neededBy)}</p>
              )}
            </div>

          </div>

          {/* Activity History Audit Trail */}
          <div className="space-y-3 pt-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Activity Status History
            </h4>
            <div className="divide-y divide-gray-100 dark:divide-gray-800 border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden text-xs">
              {matchedQuote.history?.map((step, idx) => (
                <div key={idx} className="p-3 bg-gray-50/50 dark:bg-gray-850 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-500" />
                    <span className="font-semibold text-gray-900 dark:text-white">Status moved to "{step.status}"</span>
                  </div>
                  <span className="text-gray-400">
                    {formatDateTime(step.at)} by {step.by}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
