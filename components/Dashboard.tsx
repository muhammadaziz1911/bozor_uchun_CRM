import React from 'react';
import { useApp } from '../contexts/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, AlertTriangle, DollarSign, Wallet } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { sales, products, strings } = useApp();

  // --- Analytics Calculations ---
  const totalRevenue = sales.reduce((sum, s) => sum + s.totalAmount, 0);
  const totalProfit = sales.reduce((sum, s) => {
    const saleCost = s.items.reduce((c, i) => c + (i.costAtSale * i.quantity), 0);
    return sum + (s.totalAmount - saleCost);
  }, 0);
  
  const lowStockCount = products.filter(p => p.stock <= p.minLimit).length;

  // Group sales by date for chart
  const chartData = React.useMemo(() => {
    const days = 7;
    const data = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-CA'); // YYYY-MM-DD
      
      const daySales = sales.filter(s => s.date.startsWith(dateStr));
      const rev = daySales.reduce((sum, s) => sum + s.totalAmount, 0);
      
      data.push({
        name: d.toLocaleDateString('uz-UZ', { weekday: 'short' }),
        amount: rev
      });
    }
    return data;
  }, [sales]);

  const formatMoney = (v: number) => new Intl.NumberFormat('uz-UZ', { style: 'currency', currency: 'UZS', maximumFractionDigits: 0 }).format(v);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
            <Wallet size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-500">{strings['dash_revenue']}</p>
            <h3 className="text-2xl font-bold text-slate-900">{formatMoney(totalRevenue)}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
            <TrendingUp size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-500">{strings['dash_profit']}</p>
            <h3 className="text-2xl font-bold text-slate-900">{formatMoney(totalProfit)}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-xl">
            <AlertTriangle size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-500">{strings['dash_low_stock']}</p>
            <h3 className="text-2xl font-bold text-slate-900">{lowStockCount} ta</h3>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-[400px]">
        <h3 className="text-lg font-bold text-slate-800 mb-6">{strings['dash_chart_title']}</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(val) => `${val/1000}k`} />
            <Tooltip 
              cursor={{fill: '#f1f5f9'}}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value: number) => [formatMoney(value), "Tushum"]}
            />
            <Bar dataKey="amount" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};