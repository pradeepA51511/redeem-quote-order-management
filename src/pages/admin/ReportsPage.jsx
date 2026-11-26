import React, { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { formatCurrency, formatDate, exportToCSV } from '../../utils/formatters';
import { 
  BarChart3, 
  Download, 
  Calendar, 
  CheckCircle2, 
  IndianRupee, 
  TrendingUp, 
  Package 
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function ReportsPage() {
  const quotes = useStore((state) => state.quotes);

  const [startDate, setStartDate] = useState('2026-06-01');
  const [endDate, setEndDate] = useState('2026-12-31');

  // Filtered by date range
  const filtered = useMemo(() => {
    return quotes.filter((q) => {
      const qDate = q.createdAt.slice(0, 10);
      return qDate >= startDate && qDate <= endDate;
    });
  }, [quotes, startDate, endDate]);

  // Aggregate by Status
  const statusSummary = useMemo(() => {
    const summary = {};
    filtered.forEach(q => {
      if (!summary[q.status]) {
        summary[q.status] = { count: 0, totalVal: 0 };
      }
      summary[q.status].count += 1;
      summary[q.status].totalVal += (Number(q.total) || 0);
    });
    return summary;
  }, [filtered]);

  // Aggregate by Product Category
  const productSummary = useMemo(() => {
    const summary = {};
    filtered.forEach(q => {
      if (!summary[q.product]) {
        summary[q.product] = { count: 0, totalVal: 0, totalQty: 0 };
      }
      summary[q.product].count += 1;
      summary[q.product].totalVal += (Number(q.total) || 0);
      summary[q.product].totalQty += (Number(q.quantity) || 0);
    });
    return summary;
  }, [filtered]);

  // Export Reports Summary CSV
  const handleExportReportCSV = () => {
    const exportData = Object.entries(productSummary).map(([product, data]) => ({
      'Product Line': product,
      'Total Quotations': data.count,
      'Aggregated Volume': data.totalQty,
      'Total Value Quoted (INR)': data.totalVal
    }));

    exportToCSV(exportData, `Redeem_Production_Report_${startDate}_to_${endDate}.csv`);
    toast.success('Report exported to CSV');
  };

  const totalPeriodRevenue = filtered
    .filter(q => ['Accepted', 'In Production', 'Delivered'].includes(q.status))
    .reduce((sum, q) => sum + (Number(q.total) || 0), 0);

  return (
    <div className="space-y-8 pb-12 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Executive Analytics & Production Reports
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Managerial reporting on quote conversion, volume demand, and monthly revenue.
          </p>
        </div>

        <button
          onClick={handleExportReportCSV}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Product Summary CSV</span>
        </button>
      </div>

      {/* Date Filter Bar */}
      <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-brand-600" />
          <span className="font-semibold text-gray-700 dark:text-gray-300">Reporting Range:</span>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-gray-400">From:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-gray-400">To:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none"
          />
        </div>

        <div className="ml-auto text-xs font-semibold text-brand-600 dark:text-brand-400">
          {filtered.length} quotations in selected date range
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Enquiries</p>
          <p className="text-3xl font-black text-gray-900 dark:text-white mt-1 font-mono">{filtered.length}</p>
          <p className="text-xs text-gray-500 mt-1">Submitted in chosen range</p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-600">Active Order Value</p>
          <p className="text-3xl font-black text-brand-700 dark:text-brand-400 mt-1 font-mono">{formatCurrency(totalPeriodRevenue)}</p>
          <p className="text-xs text-gray-500 mt-1">Accepted, In-Prod & Delivered</p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-purple-600">Conversion Ratio</p>
          <p className="text-3xl font-black text-purple-600 mt-1 font-mono">
            {filtered.length > 0 ? Math.round((filtered.filter(q => ['Accepted', 'In Production', 'Delivered'].includes(q.status)).length / filtered.length) * 100) : 0}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Quotation won rate</p>
        </div>
      </div>

      {/* Summary Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Product Category Breakdown Table */}
        <div className="lg:col-span-7 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-sm text-gray-900 dark:text-white">
              Category Demand & Quoted Value
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-gray-800/60 text-gray-500 font-semibold uppercase">
                <tr>
                  <th className="py-2.5 px-4">Product Category</th>
                  <th className="py-2.5 px-4 text-center">Quotes</th>
                  <th className="py-2.5 px-4 text-right">Volume</th>
                  <th className="py-2.5 px-4 text-right">Total Value (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {Object.entries(productSummary).map(([product, data]) => (
                  <tr key={product} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      {product}
                    </td>
                    <td className="py-3 px-4 text-center font-mono">{data.count}</td>
                    <td className="py-3 px-4 text-right font-mono">{data.totalQty.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-brand-600 dark:text-brand-400">
                      {formatCurrency(data.totalVal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Status Breakdown Table */}
        <div className="lg:col-span-5 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-sm text-gray-900 dark:text-white">
              Status Conversion Breakdown
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-gray-800/60 text-gray-500 font-semibold uppercase">
                <tr>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4 text-center">Count</th>
                  <th className="py-2.5 px-4 text-right">Value (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {Object.entries(statusSummary).map(([status, data]) => (
                  <tr key={status} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      {status}
                    </td>
                    <td className="py-3 px-4 text-center font-mono">{data.count}</td>
                    <td className="py-3 px-4 text-right font-mono font-semibold">
                      {formatCurrency(data.totalVal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
