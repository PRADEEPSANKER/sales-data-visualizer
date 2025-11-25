import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './Chart.css';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];
const COLORS_DARK = ['#818cf8', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', '#60a5fa'];

export function TopProductsChart({ data, theme }) {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <span className="chart-icon">📊</span>
          <h3 className="chart-title">Top Products by Revenue</h3>
        </div>
        <div className="chart-empty">
          <span className="empty-icon">📭</span>
          <p>No data for selected filters</p>
        </div>
      </div>
    );
  }

  const colors = theme === 'dark' ? COLORS_DARK : COLORS;
  const gridColor = theme === 'dark' ? '#334155' : '#e5e7eb';
  const textColor = theme === 'dark' ? '#f1f5f9' : '#1a1a2e';

  // Limit to top 10 products for readability
  const topData = data.slice(0, 10);

  return (
    <div className="chart-container">
      <div className="chart-header">
        <span className="chart-icon">📊</span>
        <h3 className="chart-title">Top Products by Revenue</h3>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={topData} margin={{ top: 10, right: 30, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            dataKey="product" 
            stroke={textColor}
            style={{ fontSize: '12px', fontWeight: '500' }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis 
            stroke={textColor}
            style={{ fontSize: '12px', fontWeight: '500' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
              border: `1px solid ${gridColor}`,
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
          />
          <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
            {topData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
