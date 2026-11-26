import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { 
  PackageCheck, 
  Clock, 
  CheckCircle2, 
  Truck, 
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function OrdersPage() {
  const { quotes, updateQuoteStatus, currentUser } = useStore();

  // Orders are quotes in 'Accepted', 'In Production', or 'Delivered'
  const activeOrders = quotes.filter(q => ['Accepted', 'In Production', 'Delivered'].includes(q.status));

  const [filterStatus, setFilterStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = activeOrders.filter(o => {
    const matchStatus = filterStatus === 'All' || o.status === filterStatus;
    const matchSearch = o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        o.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        o.product.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleAdvanceStatus = (id, currentStatus) => {
    let nextStatus = currentStatus;
    if (currentStatus === 'Accepted') nextStatus = 'In Production';
    else if (currentStatus === 'In Production') nextStatus = 'Delivered';

    if (nextStatus !== currentStatus) {
      updateQuoteStatus(id, nextStatus, currentUser?.name || 'Staff');
      toast.success(`Order ${id} advanced to "${nextStatus}"`);
    }
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Active Production & Dispatched Orders
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Real-time shop-floor tracking of accepted contracts and packaging runs.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search order by ID, Client, or Product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>

        <div className="w-full sm:w-56">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
          >
            <option value="All">All Active Stages</option>
            <option value="Accepted">Accepted (Awaiting Extruder)</option>
            <option value="In Production">In Production (Plant Running)</option>
            <option value="Delivered">Delivered (Completed)</option>
          </select>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full py-16 text-center text-gray-400">
            No active orders matching search query.
          </div>
        ) : (
          filtered.map((order) => {
            const isAccepted = order.status === 'Accepted';
            const isInProd = order.status === 'In Production';
            const isDelivered = order.status === 'Delivered';

            // Progress estimation percentage
            const progressPct = isAccepted ? 25 : isInProd ? 70 : 100;

            return (
              <div
                key={order.id}
                className="rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono font-bold text-sm text-brand-600 dark:text-brand-400">
                      {order.id}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isAccepted ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300' :
                      isInProd ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    {order.customer.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {order.customer.company || order.customer.city}
                  </p>

                  {/* Order Specs */}
                  <div className="mt-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 text-xs space-y-1">
                    <p><span className="text-gray-400">Product:</span> <strong>{order.product}</strong> ({order.size})</p>
                    <p><span className="text-gray-400">Volume:</span> {order.quantity} {order.unit}</p>
                    <p><span className="text-gray-400">Commercial Total:</span> <strong className="text-brand-600 dark:text-brand-400">{formatCurrency(order.total)}</strong></p>
                    {order.neededBy && (
                      <p><span className="text-gray-400">Target Dispatch:</span> {formatDate(order.neededBy)}</p>
                    )}
                  </div>

                  {/* Shop Floor Progress Bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-[11px] text-gray-500">
                      <span>Production Progress</span>
                      <span className="font-mono font-bold">{progressPct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          isDelivered ? 'bg-emerald-500' : isInProd ? 'bg-amber-500' : 'bg-purple-500'
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Order Workflow Actions */}
                <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <Link
                    to={`/admin/quotes/${order.id}`}
                    className="text-xs font-bold text-gray-600 dark:text-gray-300 hover:underline"
                  >
                    View Details →
                  </Link>

                  {isInProd && (
                    <button
                      onClick={() => handleAdvanceStatus(order.id, order.status)}
                      className="px-3 py-1.5 rounded-xl font-bold text-xs bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      Mark Dispatched
                    </button>
                  )}

                  {isAccepted && (
                    <button
                      onClick={() => handleAdvanceStatus(order.id, order.status)}
                      className="px-3 py-1.5 rounded-xl font-bold text-xs bg-amber-600 text-white hover:bg-amber-700"
                    >
                      Start Extrusion Run
                    </button>
                  )}
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
