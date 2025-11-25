import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import './Chart.css';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];
const COLORS_DARK = ['#818cf8', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', '#60a5fa'];

export function RevenueByRegionChart({ data, theme }) {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <span className="chart-icon">🌍</span>
          <h3 className="chart-title">Revenue by Region</h3>
        </div>
        <div className="chart-empty">
          <span className="empty-icon">📭</span>
          <p>No data for selected filters</p>
        </div>
      </div>
    );
  }

  const colors = theme === 'dark' ? COLORS_DARK : COLORS;
  const textColor = theme === 'dark' ? '#f1f5f9' : '#1a1a2e';

  return (
    <div className="chart-container">
      <div className="chart-header">
        <span className="chart-icon">🌍</span>
        <h3 className="chart-title">Revenue by Region</h3>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            dataKey="revenue"
            nameKey="region"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={(entry) => entry.region}
            labelStyle={{ 
              fontSize: '12px', 
              fontWeight: '600',
              fill: textColor,
            }}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{
              backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
              border: `1px solid ${theme === 'dark' ? '#334155' : '#e5e7eb'}`,
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
          />
          <Legend 
            wrapperStyle={{
              fontSize: '12px',
              fontWeight: '500',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
