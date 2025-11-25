/**
 * @typedef {Object} SalesRecord
 * @property {Date} date - Transaction date
 * @property {string} product - Product name
 * @property {string} region - Geographic region
 * @property {number} quantity - Number of units sold
 * @property {number} revenue - Total revenue
 */

/**
 * @typedef {Object} FilterState
 * @property {Object} dateRange - Date range filter
 * @property {Date|null} dateRange.start - Start date
 * @property {Date|null} dateRange.end - End date
 * @property {string|null} region - Selected region
 * @property {string|null} product - Selected product
 */

/**
 * @typedef {Object} KPIData
 * @property {number} totalSales - Total sales quantity
 * @property {number} totalRevenue - Total revenue
 */

/**
 * @typedef {Object} ChartData
 * @property {Array<{date: string, sales: number}>} salesOverTime - Sales over time data
 * @property {Array<{product: string, revenue: number}>} topProducts - Top products data
 * @property {Array<{region: string, revenue: number}>} revenueByRegion - Revenue by region data
 */

/**
 * @typedef {Object} ParseError
 * @property {string} error - Error message
 */

export {};
