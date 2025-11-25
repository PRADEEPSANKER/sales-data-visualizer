/**
 * Transform sales records into chart-ready data
 * @param {Array} records - Sales records
 * @returns {Object} Chart data for all visualizations
 */
export function transformToChartData(records) {
  // Handle empty array case
  if (!records || records.length === 0) {
    return {
      salesOverTime: [],
      topProducts: [],
      revenueByRegion: [],
    };
  }

  // Sales over time (group by date, sum quantities)
  const salesByDate = new Map();
  records.forEach(record => {
    const dateStr = record.date.toISOString().split('T')[0];
    const currentSales = salesByDate.get(dateStr) || 0;
    salesByDate.set(dateStr, currentSales + (record.quantity || 0));
  });

  const salesOverTime = Array.from(salesByDate.entries())
    .map(([date, sales]) => ({
      date,
      sales: isNaN(sales) ? 0 : sales,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // Top products (group by product, sum revenue, sort descending)
  const revenueByProduct = new Map();
  records.forEach(record => {
    const currentRevenue = revenueByProduct.get(record.product) || 0;
    revenueByProduct.set(record.product, currentRevenue + (record.revenue || 0));
  });

  const topProducts = Array.from(revenueByProduct.entries())
    .map(([product, revenue]) => ({
      product,
      revenue: isNaN(revenue) ? 0 : revenue,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  // Revenue by region (group by region, sum revenue)
  const revenueByRegionMap = new Map();
  records.forEach(record => {
    const currentRevenue = revenueByRegionMap.get(record.region) || 0;
    revenueByRegionMap.set(record.region, currentRevenue + (record.revenue || 0));
  });

  const revenueByRegion = Array.from(revenueByRegionMap.entries())
    .map(([region, revenue]) => ({
      region,
      revenue: isNaN(revenue) ? 0 : revenue,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  return {
    salesOverTime,
    topProducts,
    revenueByRegion,
  };
}
