import { getUniqueRegions, getUniqueProducts } from '../utils/dataFilter';
import './FilterPanel.css';

export function FilterPanel({ filters, onFilterChange, data }) {
  const regions = getUniqueRegions(data);
  const products = getUniqueProducts(data);

  const handleDateStartChange = (value) => {
    onFilterChange({
      ...filters,
      dateRange: {
        ...filters.dateRange,
        start: value ? new Date(value) : null,
      },
    });
  };

  const handleDateEndChange = (value) => {
    onFilterChange({
      ...filters,
      dateRange: {
        ...filters.dateRange,
        end: value ? new Date(value) : null,
      },
    });
  };

  const handleRegionChange = (value) => {
    onFilterChange({
      ...filters,
      region: value || null,
    });
  };

  const handleProductChange = (value) => {
    onFilterChange({
      ...filters,
      product: value || null,
    });
  };

  const handleClearFilters = () => {
    onFilterChange({
      dateRange: { start: null, end: null },
      region: null,
      product: null,
    });
  };

  const hasActiveFilters = 
    filters.dateRange.start !== null ||
    filters.dateRange.end !== null ||
    filters.region !== null ||
    filters.product !== null;

  const formatDateForInput = (date) => {
    if (!date) return '';
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="filter-panel">
      <div className="filter-panel-header">
        <div className="filter-header-content">
          <span className="filter-icon">🔍</span>
          <h2>Filters</h2>
        </div>
        {hasActiveFilters && (
          <button onClick={handleClearFilters} className="filter-clear-btn">
            ✕ Clear All
          </button>
        )}
      </div>

      <div className="filter-panel-grid">
        <div className="filter-group">
          <label htmlFor="date-start" className="filter-label">
            📅 Start Date
          </label>
          <input
            id="date-start"
            type="date"
            value={formatDateForInput(filters.dateRange.start)}
            onChange={(e) => handleDateStartChange(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="date-end" className="filter-label">
            📅 End Date
          </label>
          <input
            id="date-end"
            type="date"
            value={formatDateForInput(filters.dateRange.end)}
            onChange={(e) => handleDateEndChange(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="region" className="filter-label">
            🌍 Region
          </label>
          <select
            id="region"
            value={filters.region || ''}
            onChange={(e) => handleRegionChange(e.target.value)}
            className="filter-input"
          >
            <option value="">All Regions</option>
            {regions.map(region => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="product" className="filter-label">
            📦 Product
          </label>
          <select
            id="product"
            value={filters.product || ''}
            onChange={(e) => handleProductChange(e.target.value)}
            className="filter-input"
          >
            <option value="">All Products</option>
            {products.map(product => (
              <option key={product} value={product}>
                {product}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
