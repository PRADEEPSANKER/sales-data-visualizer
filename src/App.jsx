import { useState, useEffect, useMemo } from 'react';
import { FileUpload } from './components/FileUpload';
import { ThemeToggle } from './components/ThemeToggle';
import { FilterPanel } from './components/FilterPanel';
import { Dashboard } from './components/Dashboard';
import { filterData } from './utils/dataFilter';
import './App.css';

function App() {
  // State for uploaded sales data
  const [salesData, setSalesData] = useState([]);
  
  // State for filters
  const [filters, setFilters] = useState({
    dateRange: {
      start: null,
      end: null,
    },
    region: null,
    product: null,
  });
  
  // State for theme
  const [theme, setTheme] = useState('light');

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }, []);

  // Handle data upload (replaces previous data)
  const handleDataUpload = (newData) => {
    setSalesData(newData);
    // Reset filters when new data is uploaded
    setFilters({
      dateRange: { start: null, end: null },
      region: null,
      product: null,
    });
  };

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Handle theme toggle
  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Memoize filtered data to optimize performance
  const filteredData = useMemo(() => {
    return filterData(salesData, filters);
  }, [salesData, filters]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>📊 Sales Data Visualizer</h1>
        <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
      </header>
      
      <main className="app-main">
        <FileUpload onDataLoaded={handleDataUpload} />
        
        {salesData.length > 0 && (
          <>
            <FilterPanel 
              filters={filters}
              onFilterChange={handleFilterChange}
              data={salesData}
            />
            
            <Dashboard data={filteredData} theme={theme} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
