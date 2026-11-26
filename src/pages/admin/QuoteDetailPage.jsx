import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { ORDER_STATUSES, PRODUCT_LINES } from '../../data/constants';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/formatters';
import { generateQuotePDF } from '../../utils/pdfGenerator';
import { 
  ArrowLeft, 
  FileDown, 
  CheckCircle, 
  Plus, 
  Trash2, 
  Clock, 
  MessageSquare, 
  Building2, 
  ShieldCheck, 
  Send,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function QuoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { quotes, updateQuotePricing, updateQuoteStatus, addInternalNote, deleteQuote, settings, currentUser } = useStore();
  const quote = quotes.find(q => q.id === id);

  // If quote not found
  if (!quote) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2 className="text-xl font-bold">Quotation record not found: {id}</h2>
        <Link to="/admin/quotes" className="text-brand-600 underline text-sm">
          Return to Quotes List
        </Link>
      </div>
    );
  }

  // Editable Line Items State
  const [items, setItems] = useState(
    quote.items && quote.items.length > 0
      ? quote.items
      : [
          {
            product: `${quote.product} (${quote.size})`,
            size: quote.size,
            qty: quote.quantity,
            rate: 210
          }
        ]
  );

  const [discount, setDiscount] = useState(quote.discount || 0);
  const [gstRate, setGstRate] = useState(quote.gst || 18);
  const [noteInput, setNoteInput] = useState('');
  const [targetStatus, setTargetStatus] = useState(quote.status);

  // Calculation Math
  const subtotal = items.reduce((acc, curr) => acc + ((Number(curr.qty) || 0) * (Number(curr.rate) || 0)), 0);
  const discountAmount = (subtotal * (Number(discount) || 0)) / 100;
  const taxableAmount = subtotal - discountAmount;
  const gstAmount = (taxableAmount * (Number(gstRate) || 0)) / 100;
  const grandTotal = Math.round(taxableAmount + gstAmount);

  // Item Management
  const handleItemChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        product: `${quote.product}`,
        size: 'Standard',
        qty: 100,
        rate: 210
      }
    ]);
  };

  const handleRemoveItem = (index) => {
    if (items.length <= 1) {
      toast.error('Quotation must contain at least one line item');
      return;
    }
    setItems(items.filter((_, i) => i !== index));
  };

  // Save Pricing Changes
  const handleSavePricing = () => {
    updateQuotePricing(quote.id, {
      items,
      discount: Number(discount),
      gst: Number(gstRate),
      total: grandTotal
    }, currentUser?.name || 'Staff');

    toast.success('Quotation pricing updated and saved!');
  };

  // Update Status with Confirmation
  const handleStatusChange = () => {
    if (targetStatus === quote.status) return;

    if (window.confirm(`Are you sure you want to transition status from "${quote.status}" to "${targetStatus}"?`)) {
      updateQuoteStatus(quote.id, targetStatus, currentUser?.name || 'Staff');
      toast.success(`Quote moved to "${targetStatus}"`);
    }
  };

  // Internal Note Submission
  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;

    addInternalNote(quote.id, noteInput.trim(), currentUser?.name || 'Staff');
    setNoteInput('');
    toast.success('Internal note recorded');
  };

  // PDF Generation
  const handleDownloadPDF = () => {
    generateQuotePDF({
      ...quote,
      items,
      discount: Number(discount),
      gst: Number(gstRate),
      total: grandTotal
    }, settings);
    toast.success(`Generating PDF for ${quote.id}`);
  };

  return (
    <div className="space-y-8 pb-16 font-sans">
      
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/quotes')}
            className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black font-mono text-gray-900 dark:text-white">
                {quote.id}
              </h1>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                ORDER_STATUSES.find(s => s.id === quote.status)?.color
              }`}>
                {quote.status}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Submitted: {formatDateTime(quote.createdAt)} • Last Edited: {formatDateTime(quote.updatedAt)}
            </p>
          </div>
        </div>

        {/* Top Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/80 border border-brand-200 dark:border-brand-800 hover:bg-brand-100"
          >
            <FileDown className="w-4 h-4" />
            <span>Generate Quotation PDF</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Details & Right Status/Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 8 Columns: Customer Info & Line Items */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Customer & Requirement Card */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-gray-100 dark:border-gray-800 pb-2">
              <Building2 className="w-4 h-4 text-brand-600" />
              Customer & Origin Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-gray-400">Customer Name:</p>
                <p className="font-bold text-gray-900 dark:text-white text-sm">{quote.customer.name}</p>
                {quote.customer.company && (
                  <p className="text-gray-600 dark:text-gray-300 font-semibold">{quote.customer.company}</p>
                )}
                <p className="text-gray-500 mt-1">{quote.customer.city}, Telangana</p>
              </div>

              <div>
                <p className="text-gray-400">Contact Channels:</p>
                <p className="font-mono text-gray-800 dark:text-gray-200">+91 {quote.customer.phone}</p>
                <p className="text-gray-600 dark:text-gray-300">{quote.customer.email}</p>
                {quote.neededBy && (
                  <p className="mt-1 text-emerald-600 font-medium">
                    Delivery Needed By: {formatDate(quote.neededBy)}
                  </p>
                )}
              </div>
            </div>

            {/* Printing & Special Notes */}
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-xs space-y-1">
              <p>
                <span className="font-semibold text-gray-700 dark:text-gray-300">Custom Brand Printing: </span>
                {quote.customPrinting ? (
                  <span className="text-amber-600 font-bold">Yes - {quote.printingNotes || 'Custom Artwork Attached'}</span>
                ) : (
                  <span className="text-gray-500">No (Plain Film)</span>
                )}
              </p>
              {quote.notes && (
                <p className="text-gray-500 italic">
                  Customer Notes: "{quote.notes}"
                </p>
              )}
            </div>
          </div>

          {/* Quotation Line Items & Calculation Table */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                  Commercial Line Items & Rates
                </h3>
                <p className="text-xs text-gray-400">
                  Update unit rates, additional sizes, and applicable discounts.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddItem}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Item</span>
              </button>
            </div>

            {/* Editable Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 dark:bg-gray-800/60 text-gray-500 font-semibold uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Item Name</th>
                    <th className="py-2.5 px-3">Size Spec</th>
                    <th className="py-2.5 px-3 w-24">Qty</th>
                    <th className="py-2.5 px-3 w-28">Rate (₹)</th>
                    <th className="py-2.5 px-3 w-28 text-right">Amount (₹)</th>
                    <th className="py-2.5 px-3 w-10 text-center"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {items.map((item, idx) => {
                    const rowAmount = (Number(item.qty) || 0) * (Number(item.rate) || 0);
                    return (
                      <tr key={idx} className="hover:bg-gray-50/50">
                        <td className="py-2 px-2">
                          <input
                            type="text"
                            value={item.product}
                            onChange={(e) => handleItemChange(idx, 'product', e.target.value)}
                            className="w-full px-2 py-1.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs"
                          />
                        </td>
                        <td className="py-2 px-2">
                          <input
                            type="text"
                            value={item.size}
                            onChange={(e) => handleItemChange(idx, 'size', e.target.value)}
                            className="w-full px-2 py-1.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs"
                          />
                        </td>
                        <td className="py-2 px-2">
                          <input
                            type="number"
                            min="1"
                            value={item.qty}
                            onChange={(e) => handleItemChange(idx, 'qty', Number(e.target.value))}
                            className="w-full px-2 py-1.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-mono"
                          />
                        </td>
                        <td className="py-2 px-2">
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={item.rate}
                            onChange={(e) => handleItemChange(idx, 'rate', Number(e.target.value))}
                            className="w-full px-2 py-1.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-mono"
                          />
                        </td>
                        <td className="py-2 px-3 text-right font-mono font-semibold">
                          ₹{rowAmount.toFixed(2)}
                        </td>
                        <td className="py-2 px-2 text-center">
                          <button
                            onClick={() => handleRemoveItem(idx)}
                            className="text-gray-400 hover:text-rose-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Summary & Taxes Calculation Box */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-end">
              <div className="w-full sm:w-72 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal:</span>
                  <span className="font-mono font-semibold">{formatCurrency(subtotal)}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-gray-500">
                    <span>Discount (%):</span>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      value={discount}
                      onChange={(e) => setDiscount(e.target.value)}
                      className="w-14 px-1.5 py-0.5 rounded border border-gray-300 dark:border-gray-700 text-right font-mono text-xs"
                    />
                  </div>
                  <span className="font-mono text-rose-500">- {formatCurrency(discountAmount)}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-gray-500">
                    <span>GST Rate (%):</span>
                    <input
                      type="number"
                      value={gstRate}
                      disabled={currentUser?.role !== 'manager'}
                      onChange={(e) => setGstRate(e.target.value)}
                      className="w-14 px-1.5 py-0.5 rounded border border-gray-300 dark:border-gray-700 text-right font-mono text-xs disabled:opacity-50"
                    />
                  </div>
                  <span className="font-mono text-brand-600">+ {formatCurrency(gstAmount)}</span>
                </div>

                <div className="pt-2 border-t border-gray-200 dark:border-gray-700 flex justify-between font-bold text-sm">
                  <span className="text-gray-900 dark:text-white">Grand Total:</span>
                  <span className="text-brand-600 dark:text-brand-400 font-mono text-base">
                    {formatCurrency(grandTotal)}
                  </span>
                </div>

                <button
                  onClick={handleSavePricing}
                  className="w-full mt-3 py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-600/20"
                >
                  Save & Apply Updated Pricing
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Right 4 Columns: Status Lifecycle & Internal Notes */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Status Change Card */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
              Update Quotation Status
            </h3>

            <div className="space-y-3">
              <select
                value={targetStatus}
                onChange={(e) => setTargetStatus(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-semibold focus:ring-2 focus:ring-brand-500 outline-none"
              >
                {ORDER_STATUSES.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>

              <button
                onClick={handleStatusChange}
                disabled={targetStatus === quote.status}
                className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-40 transition-opacity"
              >
                Confirm Status Transition
              </button>
            </div>
          </div>

          {/* Internal Notes with Timestamps */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-brand-600" />
              Internal Staff Notes
            </h3>

            {/* Note input form */}
            <form onSubmit={handleAddNote} className="space-y-2">
              <textarea
                rows={3}
                placeholder="Add confidential production note or payment status..."
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
              />
              <button
                type="submit"
                className="w-full py-2 px-3 rounded-xl font-bold text-xs bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Save Internal Note</span>
              </button>
            </form>

            {/* Notes List */}
            <div className="space-y-3 pt-2 max-h-72 overflow-y-auto">
              {(quote.internalNotes || []).length === 0 ? (
                <p className="text-xs text-gray-400 italic text-center py-2">
                  No internal notes recorded yet.
                </p>
              ) : (
                quote.internalNotes.map((note) => (
                  <div key={note.id} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700/60 text-xs space-y-1">
                    <p className="text-gray-800 dark:text-gray-200 leading-relaxed">{note.text}</p>
                    <p className="text-[10px] text-gray-400">
                      {formatDateTime(note.at)} by <strong className="text-gray-600 dark:text-gray-300">{note.by}</strong>
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Activity Lifecycle Audit Trail */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-600" />
              Activity Status History
            </h3>

            <div className="space-y-3 max-h-60 overflow-y-auto text-xs">
              {(quote.history || []).map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-brand-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Moved to "{step.status}"
                    </p>
                    <p className="text-[10px] text-gray-400">
                      {formatDateTime(step.at)} by {step.by}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
