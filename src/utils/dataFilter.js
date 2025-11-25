/**
 * Filter sales records based on filter criteria
 * @param {Array} records - Sales records
 * @param {Object} filters - Filter state
 * @returns {Array} Filtered records
 */
export function filterData(records, filters) {
  return records.filter(record => {
    // Date range filter
    if (filters.dateRange.start || filters.dateRange.end) {
      const recordDate = record.date.getTime();
      
      if (filters.dateRange.start) {
        const startTime = filters.dateRange.start.getTime();
        if (recordDate < startTime) {
          return false;
        }
      }
      
      if (filters.dateRange.end) {
        const endTime = filters.dateRange.end.getTime();
        // Set end time to end of day
        const endOfDay = new Date(endTime);
        endOfDay.setHours(23, 59, 59, 999);
        if (recordDate > endOfDay.getTime()) {
          return false;
        }
      }
    }

    // Region filter (exact match)
    if (filters.region !== null && record.region !== filters.region) {
      return false;
    }

    // Product filter (exact match)
    if (filters.product !== null && record.product !== filters.product) {
      return false;
    }

    // All filters passed (logical AND)
    return true;
  });
}

/**
 * Get unique regions from records
 * @param {Array} records - Sales records
 * @returns {Array} Unique regions sorted
 */
export function getUniqueRegions(records) {
  const regions = new Set(records.map(r => r.region));
  return Array.from(regions).sort();
}

/**
 * Get unique products from records
 * @param {Array} records - Sales records
 * @returns {Array} Unique products sorted
 */
export function getUniqueProducts(records) {
  const products = new Set(records.map(r => r.product));
  return Array.from(products).sort();
}
