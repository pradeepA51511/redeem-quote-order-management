import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { 
  FileSpreadsheet, 
  PackageCheck, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  IndianRupee, 
  ArrowRight,
  Sparkles,
  Users
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line,
  CartesianGrid,
  Legend
} from 'recharts';

export default function DashboardPage() {
  const quotes = useStore((state) => state.quotes);
  const currentUser = useStore((state) => state.currentUser);

  // KPIs
  const totalQuotes = quotes.length;
  const newQuotes = quotes.filter(q => q.status === 'New').length;
  const inProduction = quotes.filter(q => q.status === 'In Production').length;
  const delivered = quotes.filter(q => q.status === 'Delivered').length;
  
  // Total Revenue (Delivered + In Production + Accepted quotes)
  const activeOrders = quotes.filter(q => ['Accepted', 'In Production', 'Delivered'].includes(q.status));
  const totalRevenue = activeOrders.reduce((sum, q) => sum + (Number(q.total) || 0), 0);
  
  // Conversion Rate (Accepted+Delivered+InProduction / Total)
  const conversionRate = totalQuotes > 0 ? Math.round((activeOrders.length / totalQuotes) * 100) : 0;

  // Monthly Breakdown (Last 6 Months: Jun, Jul, Aug, Sep, Oct, Nov)
  const monthNames = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const monthData = [
    { month: 'Jun', quotes: 3, revenue: 178607 },
    { month: 'Jul', quotes: 3, revenue: 283863 },
    { month: 'Aug', quotes: 2, revenue: 187429 },
    { month: 'Sep', quotes: 3, revenue: 179951 },
    { month: 'Oct', quotes: 3, revenue: 133788 },
    { month: 'Nov', quotes: 6, revenue: 358884 },
  ];

  // Quotes by Product for Pie Chart
  const productCountMap = {};
  quotes.forEach(q => {
    productCountMap[q.product] = (productCountMap[q.product] || 0) + 1;
  });

  const pieData = Object.entries(productCountMap).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#16a34a', '#2563eb', '#d97706', '#9333ea', '#0d9488', '#e11d48', '#4f46e5', '#ca8a04'];

  const recentQuotes = quotes.slice(0, 6);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Welcome Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Production & Sales Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Plant Overview for Redeem Industry • Signed in as <strong className="text-gray-800 dark:text-gray-200">{currentUser?.name}</strong> ({currentUser?.role})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/quotes"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Review Enquiries ({newQuotes} New)</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards (6 Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Quotes</span>
            <FileSpreadsheet className="w-4 h-4 text-brand-600" />
          </div>
          <p className="text-2xl font-black text-gray-900 dark:text-white font-mono">{totalQuotes}</p>
          <p className="text-[10px] text-gray-500 mt-1">All time enquiries</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">New Pending</span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-black text-blue-600 font-mono">{newQuotes}</p>
          <p className="text-[10px] text-gray-500 mt-1">Awaiting pricing</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">In Production</span>
            <PackageCheck className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-black text-amber-600 font-mono">{inProduction}</p>
          <p className="text-[10px] text-gray-500 mt-1">On plant extruder</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">Delivered</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-emerald-600 font-mono">{delivered}</p>
          <p className="text-[10px] text-gray-500 mt-1">Completed orders</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">Revenue</span>
            <IndianRupee className="w-4 h-4 text-brand-600" />
          </div>
          <p className="text-xl font-black text-brand-700 dark:text-brand-400 truncate">
            {formatCurrency(totalRevenue)}
          </p>
          <p className="text-[10px] text-gray-500 mt-1">Active + Delivered</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">Conversion</span>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-black text-purple-600 font-mono">{conversionRate}%</p>
          <p className="text-[10px] text-gray-500 mt-1">Quote to order win</p>
        </div>

      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Bar Chart: Quotes Per Month */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">
              Quote Volumes by Month (Last 6 Months)
            </h3>
            <span className="text-[11px] text-gray-400">Total Enquiries</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="quotes" fill="#16a34a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Product Breakdown */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">
              Enquiry Distribution by Product Line
            </h3>
            <span className="text-[11px] text-gray-400">8 Categories</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart: Revenue Trend */}
        <div className="lg:col-span-12 p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                Revenue Invoiced & Quoted Trend (INR)
              </h3>
              <p className="text-xs text-gray-400">Monthly billing progression across Telangana buyers</p>
            </div>
            <span className="text-xs font-bold text-brand-600 dark:text-brand-400 font-mono">
              6M Total: {formatCurrency(totalRevenue)}
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis 
                  tick={{ fontSize: 11 }}
                  tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  formatter={(value) => [formatCurrency(value), 'Revenue']}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#16a34a" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#16a34a' }} 
                  activeDot={{ r: 6 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Quotes List Table */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xs overflow-hidden">
        <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Recent Customer Quotation Requests
            </h3>
            <p className="text-xs text-gray-400">Latest enquiries submitted via website</p>
          </div>
          <Link
            to="/admin/quotes"
            className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
          >
            <span>View All Quotes ({quotes.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-800/60 text-gray-500 uppercase tracking-wider font-semibold border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="py-3 px-4">Quote ID</th>
                <th className="py-3 px-4">Customer / Company</th>
                <th className="py-3 px-4">Product & Size</th>
                <th className="py-3 px-4">Volume</th>
                <th className="py-3 px-4">Quoted Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {recentQuotes.map((q) => (
                <tr key={q.id} className="hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-brand-600 dark:text-brand-400">
                    {q.id}
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-gray-900 dark:text-white">{q.customer.name}</p>
                    <p className="text-[11px] text-gray-400">{q.customer.company || q.customer.city}</p>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-medium">{q.product}</p>
                    <p className="text-[10px] text-gray-400">{q.size}</p>
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {q.quantity} {q.unit}
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white">
                    {q.total > 0 ? formatCurrency(q.total) : <span className="text-amber-500">Pending</span>}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">
                      {q.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      to={`/admin/quotes/${q.id}`}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 dark:bg-brand-950 dark:text-brand-300 dark:hover:bg-brand-900"
                    >
                      Open
                    </Link>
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
