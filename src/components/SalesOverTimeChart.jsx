import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import './Chart.css';

export function SalesOverTimeChart({ data, theme }) {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <span className="chart-icon">📈</span>
          <h3 className="chart-title">Sales Over Time</h3>
        </div>
        <div className="chart-empty">
          <span className="empty-icon">📭</span>
          <p>No data for selected filters</p>
        </div>
      </div>
    );
  }

  const colors = {
    line: theme === 'dark' ? '#818cf8' : '#6366f1',
    area: theme === 'dark' ? 'rgba(129, 140, 248, 0.2)' : 'rgba(99, 102, 241, 0.2)',
    grid: theme === 'dark' ? '#334155' : '#e5e7eb',
    text: theme === 'dark' ? '#f1f5f9' : '#1a1a2e',
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <span className="chart-icon">📈</span>
        <h3 className="chart-title">Sales Over Time</h3>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.line} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={colors.line} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
          <XAxis 
            dataKey="date" 
            stroke={colors.text}
            style={{ fontSize: '12px', fontWeight: '500' }}
          />
          <YAxis 
            stroke={colors.text}
            style={{ fontSize: '12px', fontWeight: '500' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
              border: `1px solid ${colors.grid}`,
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
          />
          <Area 
            type="monotone" 
            dataKey="sales" 
            stroke={colors.line}
            strokeWidth={3}
            fill="url(#colorSales)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
