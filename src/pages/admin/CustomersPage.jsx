import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Users, Search, Building2, Phone, Mail, ShoppingBag } from 'lucide-react';

export default function CustomersPage() {
  const quotes = useStore((state) => state.quotes);
  const [searchTerm, setSearchTerm] = useState('');

  // Aggregate Customers from quotes data model
  const customers = useMemo(() => {
    const map = {};

    quotes.forEach((q) => {
      const key = q.customer.phone.trim();
      if (!map[key]) {
        map[key] = {
          phone: q.customer.phone,
          name: q.customer.name,
          email: q.customer.email,
          company: q.customer.company || '',
          city: q.customer.city,
          quotesCount: 0,
          totalValue: 0,
          quotesList: [],
          lastEnquiryDate: q.createdAt
        };
      }

      map[key].quotesCount += 1;
      map[key].totalValue += (Number(q.total) || 0);
      map[key].quotesList.push(q);

      if (new Date(q.createdAt) > new Date(map[key].lastEnquiryDate)) {
        map[key].lastEnquiryDate = q.createdAt;
      }
    });

    return Object.values(map);
  }, [quotes]);

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6 pb-12 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Customer Directory & Order History
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Aggregated profile list built dynamically from quotation submissions.
          </p>
        </div>
      </div>

      {/* Search Toolbar */}
      <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by customer name, store name, city, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>
      </div>

      {/* Customer Directory Table */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-800/60 text-gray-500 uppercase tracking-wider font-semibold border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="py-3 px-4">Client Name</th>
                <th className="py-3 px-4">Enterprise / Shop</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">City / Region</th>
                <th className="py-3 px-4 text-center">Enquiries</th>
                <th className="py-3 px-4">Lifetime Quoted</th>
                <th className="py-3 px-4">Latest Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filtered.map((c) => (
                <tr key={c.phone} className="hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-gray-900 dark:text-white text-sm">{c.name}</p>
                    {c.quotesCount > 1 && (
                      <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-100 text-brand-800 dark:bg-brand-950 dark:text-brand-300">
                        ★ Repeat Buyer ({c.quotesCount} orders)
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-gray-700 dark:text-gray-300">
                    {c.company || 'Direct Buyer'}
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-mono text-gray-800 dark:text-gray-200">+91 {c.phone}</p>
                    <p className="text-gray-400 text-[11px]">{c.email}</p>
                  </td>
                  <td className="py-3.5 px-4 text-gray-600 dark:text-gray-300">
                    {c.city}, Telangana
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-bold text-gray-900 dark:text-white">
                    {c.quotesCount}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-brand-600 dark:text-brand-400">
                    {formatCurrency(c.totalValue)}
                  </td>
                  <td className="py-3.5 px-4 text-gray-400 text-[11px]">
                    {formatDate(c.lastEnquiryDate)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
