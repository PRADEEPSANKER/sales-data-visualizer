import './KPICard.css';

export function KPICard({ label, value, prefix = '', icon = '📊' }) {
  const formatNumber = (num) => {
    return num.toLocaleString('en-US', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    });
  };

  return (
    <div className="kpi-card">
      <div className="kpi-icon">{icon}</div>
      <div className="kpi-content">
        <div className="kpi-label">{label}</div>
        <div className="kpi-value">
          {prefix}{formatNumber(value)}
        </div>
      </div>
    </div>
  );
}
