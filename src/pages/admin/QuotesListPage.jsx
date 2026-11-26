import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { ORDER_STATUSES, PRODUCT_LINES } from '../../data/constants';
import { formatCurrency, formatDate, exportToCSV } from '../../utils/formatters';
import { 
  Search, 
  Filter, 
  Download, 
  CheckSquare, 
  Square, 
  Trash2, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Eye,
  SlidersHorizontal,
  RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function QuotesListPage() {
  const { quotes, bulkUpdateStatus, deleteQuote, currentUser } = useStore();

  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [productFilter, setProductFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  // Pagination state (10 per page)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Selected for Bulk Action
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkStatus, setBulkStatus] = useState('Quoted');

  // Filtered & Sorted Data
  const filteredQuotes = useMemo(() => {
    return quotes.filter((q) => {
      // Search by ID, Customer Name, Company, or Phone
      const matchesSearch = 
        q.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (q.customer.company && q.customer.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
        q.customer.phone.includes(searchTerm);

      const matchesStatus = statusFilter === 'All' || q.status === statusFilter;
      const matchesProduct = productFilter === 'All' || q.product === productFilter;
      const matchesDate = !dateFilter || q.createdAt.startsWith(dateFilter);

      return matchesSearch && matchesStatus && matchesProduct && matchesDate;
    }).sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (sortField === 'customer') {
        valA = a.customer.name;
        valB = b.customer.name;
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [quotes, searchTerm, statusFilter, productFilter, dateFilter, sortField, sortOrder]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredQuotes.length / itemsPerPage) || 1;
  const paginatedQuotes = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredQuotes.slice(start, start + itemsPerPage);
  }, [filteredQuotes, currentPage]);

  // Bulk Selection Handlers
  const handleSelectAll = () => {
    if (selectedIds.length === paginatedQuotes.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedQuotes.map(q => q.id));
    }
  };

  const handleToggleSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleApplyBulk = () => {
    if (selectedIds.length === 0) return;
    bulkUpdateStatus(selectedIds, bulkStatus, currentUser?.name || 'Staff');
    toast.success(`Updated ${selectedIds.length} quotes to "${bulkStatus}"`);
    setSelectedIds([]);
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    const exportData = filteredQuotes.map(q => ({
      'Quote ID': q.id,
      'Customer Name': q.customer.name,
      'Phone': q.customer.phone,
      'Email': q.customer.email,
      'Company': q.customer.company || '',
      'City': q.customer.city,
      'Product': q.product,
      'Size': q.size,
      'Quantity': q.quantity,
      'Unit': q.unit,
      'Custom Printing': q.customPrinting ? 'Yes' : 'No',
      'Total Amount': q.total,
      'Status': q.status,
      'Created Date': formatDate(q.createdAt)
    }));

    exportToCSV(exportData, `Redeem_Quotes_${new Date().toISOString().slice(0, 10)}.csv`);
    toast.success('Quotes exported as CSV');
  };

  const handleDelete = (id) => {
    if (currentUser?.role !== 'manager') {
      toast.error('Only Managers have permission to delete quotation records.');
      return;
    }
    if (window.confirm(`Are you sure you want to permanently delete quotation ${id}?`)) {
      deleteQuote(id);
      toast.success(`Quotation ${id} deleted`);
    }
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      
      {/* Page Title & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Quotations & Enquiries
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Manage customer enquiries, calculate custom rates, and generate commercial quotations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-800 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          
          {/* Search box */}
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ID, Customer, Phone, or City..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="All">All Statuses</option>
              {ORDER_STATUSES.map(s => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          {/* Product Filter */}
          <div>
            <select
              value={productFilter}
              onChange={(e) => { setProductFilter(e.target.value); setCurrentPage(1); }}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="All">All Products</option>
              {PRODUCT_LINES.map(p => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Date Created Filter */}
          <div>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => { setDateFilter(e.target.value); setCurrentPage(1); }}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

        </div>

        {/* Bulk Action Bar (Visible when rows selected) */}
        {selectedIds.length > 0 && (
          <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-brand-700 dark:text-brand-400">
              {selectedIds.length} quotations selected
            </span>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Bulk status change:</span>
              <select
                value={bulkStatus}
                onChange={(e) => setBulkStatus(e.target.value)}
                className="px-2.5 py-1 rounded-lg border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-gray-800"
              >
                {ORDER_STATUSES.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
              <button
                onClick={handleApplyBulk}
                className="px-3 py-1 rounded-lg bg-brand-600 text-white font-bold hover:bg-brand-700 text-xs"
              >
                Apply
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Quotes Table */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-800/60 text-gray-500 uppercase tracking-wider font-semibold border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="py-3 px-4 w-10 text-center">
                  <button onClick={handleSelectAll} className="text-gray-400 hover:text-gray-700">
                    {selectedIds.length === paginatedQuotes.length && paginatedQuotes.length > 0 ? (
                      <CheckSquare className="w-4 h-4 text-brand-600" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th className="py-3 px-4">Quote ID</th>
                <th className="py-3 px-4">Customer Details</th>
                <th className="py-3 px-4">Product Category & Spec</th>
                <th className="py-3 px-4">Volume</th>
                <th className="py-3 px-4">Quoted (INR)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {paginatedQuotes.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-gray-400">
                    No quotation records matched your filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedQuotes.map((q) => {
                  const isSelected = selectedIds.includes(q.id);
                  const statusObj = ORDER_STATUSES.find(s => s.id === q.status);

                  return (
                    <tr 
                      key={q.id} 
                      className={`hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors ${
                        isSelected ? 'bg-brand-50/50 dark:bg-brand-950/30' : ''
                      }`}
                    >
                      <td className="py-3 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelect(q.id)}
                          className="w-3.5 h-3.5 rounded text-brand-600 focus:ring-brand-500"
                        />
                      </td>

                      <td className="py-3 px-4 font-mono font-bold text-brand-600 dark:text-brand-400">
                        <Link to={`/admin/quotes/${q.id}`} className="hover:underline">
                          {q.id}
                        </Link>
                      </td>

                      <td className="py-3 px-4">
                        <p className="font-bold text-gray-900 dark:text-white">{q.customer.name}</p>
                        <p className="text-[11px] text-gray-400">
                          {q.customer.company ? `${q.customer.company} • ` : ''}{q.customer.city}
                        </p>
                        <p className="text-[10px] text-gray-400 font-mono">+91 {q.customer.phone}</p>
                      </td>

                      <td className="py-3 px-4">
                        <p className="font-semibold text-gray-800 dark:text-gray-200">{q.product}</p>
                        <p className="text-[11px] text-gray-400">{q.size}</p>
                        {q.customPrinting && (
                          <span className="inline-block mt-0.5 px-1.5 py-0.2 text-[9px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded">
                            Custom Printed
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4 font-mono font-medium">
                        {q.quantity} {q.unit}
                      </td>

                      <td className="py-3 px-4 font-bold text-gray-900 dark:text-white font-mono">
                        {q.total > 0 ? (
                          formatCurrency(q.total)
                        ) : (
                          <span className="text-amber-500 font-normal">Pending Rate</span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusObj?.color || 'bg-gray-100 text-gray-800'}`}>
                          {q.status}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-gray-500 text-[11px]">
                        {formatDate(q.createdAt)}
                      </td>

                      <td className="py-3 px-4 text-right space-x-1">
                        <Link
                          to={`/admin/quotes/${q.id}`}
                          title="Open Quote Details"
                          className="inline-flex p-1.5 rounded-lg text-gray-500 hover:text-brand-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        {currentUser?.role === 'manager' && (
                          <button
                            onClick={() => handleDelete(q.id)}
                            title="Delete Quote (Manager Only)"
                            className="inline-flex p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500">
          <p>
            Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredQuotes.length)} - {Math.min(currentPage * itemsPerPage, filteredQuotes.length)} of {filteredQuotes.length} quotes
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-gray-800 dark:text-gray-200">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
