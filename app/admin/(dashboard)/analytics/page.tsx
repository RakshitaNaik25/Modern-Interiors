'use client';

import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import styles from '../admin.module.css';

// ── Mock Data ─────────────────────────────────────────────
const revenueData = [
  { month: 'Nov', revenue: 42000, orders: 8 },
  { month: 'Dec', revenue: 68000, orders: 14 },
  { month: 'Jan', revenue: 55000, orders: 11 },
  { month: 'Feb', revenue: 91000, orders: 19 },
  { month: 'Mar', revenue: 78000, orders: 16 },
  { month: 'Apr', revenue: 112000, orders: 24 },
];

const categoryData = [
  { name: 'Modular Kitchens', value: 45, color: '#5C8B6E' },
  { name: 'Wallpapers', value: 28, color: '#C8A97E' },
  { name: 'Luxury Blinds', value: 18, color: '#3D6B52' },
  { name: 'Furniture', value: 9, color: '#A9C2AB' },
];

const weeklyVisits = [
  { day: 'Mon', visits: 120 },
  { day: 'Tue', visits: 189 },
  { day: 'Wed', visits: 245 },
  { day: 'Thu', visits: 178 },
  { day: 'Fri', visits: 310 },
  { day: 'Sat', visits: 290 },
  { day: 'Sun', visits: 160 },
];

const topProducts = [
  { name: 'Viento Sunshade B-70', sales: 32, revenue: '₹1,28,000' },
  { name: 'Bigg Boss Wallpaper', sales: 28, revenue: '₹84,000' },
  { name: 'Modular L-Shape Kitchen', sales: 12, revenue: '₹2,40,000' },
  { name: 'Texture Aura Series', sales: 19, revenue: '₹57,000' },
  { name: 'Comfy Sofa Set', sales: 8, revenue: '₹96,000' },
];

// ── KPI Card ─────────────────────────────────────────────
function KpiCard({ label, value, delta, deltaPositive, color }: {
  label: string; value: string; delta: string; deltaPositive: boolean; color: string;
}) {
  return (
    <div className={styles.bentoCard} style={{ borderTop: `3px solid ${color}` }}>
      <div className={styles.statTitle}>{label}</div>
      <div className={styles.statValue} style={{ fontSize: '2rem' }}>{value}</div>
      <div className={styles.statDelta} style={{ color: deltaPositive ? '#5C8B6E' : '#e06060' }}>
        {deltaPositive ? '↑' : '↓'} {delta}
      </div>
    </div>
  );
}

// ── Custom Tooltip ────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#fff',
        border: '1px solid rgba(28,43,45,0.08)',
        borderRadius: '10px',
        padding: '0.75rem 1rem',
        boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        fontSize: '0.85rem',
      }}>
        <p style={{ fontWeight: 700, color: '#1C2B2D', marginBottom: '4px' }}>{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color || '#5C8B6E' }}>
            {p.name}: {p.name === 'revenue' ? `₹${p.value.toLocaleString()}` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  return (
    <div>
      <h1 style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, color: '#1C2B2D', fontSize: '1.5rem', marginBottom: '0.25rem' }}>
        Analytics
      </h1>
      <p style={{ color: '#9A9288', fontSize: '0.9rem', marginBottom: '2rem' }}>
        Performance overview · Last 6 months
      </p>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '1.5rem' }}>
        <KpiCard label="Total Revenue" value="₹4,46,000" delta="18% vs last period" deltaPositive color="#5C8B6E" />
        <KpiCard label="Total Orders" value="92" delta="12 new this month" deltaPositive color="#C8A97E" />
        <KpiCard label="Avg Order Value" value="₹4,848" delta="6% improvement" deltaPositive color="#3D6B52" />
        <KpiCard label="Bounce Rate" value="38%" delta="2% from last month" deltaPositive={false} color="#e06060" />
      </div>

      {/* Revenue + Weekly Visits */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '1.25rem', marginBottom: '1.5rem' }}>

        {/* Revenue Area Chart */}
        <div className={styles.bentoCard}>
          <h3 style={{ marginBottom: '1.5rem' }}>Monthly Revenue & Orders</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5C8B6E" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#5C8B6E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(28,43,45,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9A9288' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9A9288' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#5C8B6E" strokeWidth={2.5} fill="url(#colorRevenue)" name="revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Visits Bar Chart */}
        <div className={styles.bentoCard}>
          <h3 style={{ marginBottom: '1.5rem' }}>Weekly Site Visits</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklyVisits} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(28,43,45,0.06)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9A9288' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9A9288' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="visits" fill="#5C8B6E" radius={[6, 6, 0, 0]} name="visits" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Pie + Top Products */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '1.25rem' }}>

        {/* Category Pie */}
        <div className={styles.bentoCard}>
          <h3 style={{ marginBottom: '1.5rem' }}>Sales by Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
            {categoryData.map((cat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.82rem', color: '#7A7268' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: cat.color, flexShrink: 0 }}></span>
                <span style={{ flex: 1 }}>{cat.name}</span>
                <span style={{ fontWeight: 700, color: '#1C2B2D' }}>{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products Table */}
        <div className={styles.bentoCard}>
          <h3 style={{ marginBottom: '1.5rem' }}>Top Performing Products</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(28,43,45,0.07)' }}>
                {['Product', 'Units Sold', 'Revenue'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '0.5rem 0.75rem', color: '#9A9288', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(28,43,45,0.04)', transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#F7F3EE')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '0.85rem 0.75rem', color: '#1C2B2D', fontWeight: 500 }}>
                    <span style={{ display: 'inline-block', width: '20px', color: '#9A9288', fontWeight: 700 }}>{i + 1}.</span>
                    {p.name}
                  </td>
                  <td style={{ padding: '0.85rem 0.75rem' }}>
                    <span style={{ background: 'rgba(92,139,110,0.1)', color: '#3D6B52', padding: '0.2rem 0.6rem', borderRadius: '50px', fontWeight: 600, fontSize: '0.82rem' }}>
                      {p.sales}
                    </span>
                  </td>
                  <td style={{ padding: '0.85rem 0.75rem', color: '#1C2B2D', fontWeight: 600 }}>{p.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
