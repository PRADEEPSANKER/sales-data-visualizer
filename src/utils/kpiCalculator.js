/**
 * Calculate KPIs from sales records
 * @param {Array} records - Sales records
 * @returns {Object} KPI data with totalSales and totalRevenue
 */
export function calculateKPIs(records) {
  // Handle empty array case
  if (!records || records.length === 0) {
    return {
      totalSales: 0,
      totalRevenue: 0,
    };
  }

  // Calculate totals
  const totalSales = records.reduce((sum, record) => {
    const quantity = record.quantity || 0;
    return sum + quantity;
  }, 0);

  const totalRevenue = records.reduce((sum, record) => {
    const revenue = record.revenue || 0;
    return sum + revenue;
  }, 0);

  // Ensure no NaN or undefined values
  return {
    totalSales: isNaN(totalSales) ? 0 : totalSales,
    totalRevenue: isNaN(totalRevenue) ? 0 : totalRevenue,
  };
}
