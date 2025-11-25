import { useMemo } from 'react';
import { calculateKPIs } from '../utils/kpiCalculator';
import { transformToChartData } from '../utils/chartTransformer';
import { KPICard } from './KPICard';
import { SalesOverTimeChart } from './SalesOverTimeChart';
import { TopProductsChart } from './TopProductsChart';
import { RevenueByRegionChart } from './RevenueByRegionChart';
import './Dashboard.css';

export function Dashboard({ data, theme }) {
  // Memoize calculations to avoid recalculation on every render
  const kpis = useMemo(() => calculateKPIs(data), [data]);
  const chartData = useMemo(() => transformToChartData(data), [data]);

  if (!data || data.length === 0) {
    return (
      <div className="dashboard-empty">
        <div className="dashboard-empty-content">
          <span className="empty-icon-large">📊</span>
          <h2>No Data Uploaded</h2>
          <p>Upload a CSV file to visualize your sales data and gain insights</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* KPI Section */}
      <div className="dashboard-kpis">
        <KPICard label="Total Sales" value={kpis.totalSales} icon="🛒" />
        <KPICard label="Total Revenue" value={kpis.totalRevenue} prefix="$" icon="💰" />
      </div>

      {/* Charts Section */}
      <div className="dashboard-charts">
        <div className="dashboard-chart-full">
          <SalesOverTimeChart data={chartData.salesOverTime} theme={theme} />
        </div>
        
        <div className="dashboard-chart">
          <TopProductsChart data={chartData.topProducts} theme={theme} />
        </div>
        
        <div className="dashboard-chart">
          <RevenueByRegionChart data={chartData.revenueByRegion} theme={theme} />
        </div>
      </div>
    </div>
  );
}
