import { useState } from 'react';
import { parseCSV } from '../utils/csvParser';
import './FileUpload.css';

export function FileUpload({ onDataLoaded }) {
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    
    if (!file) {
      return;
    }

    // Check file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      setError('File too large. Maximum size is 10MB.');
      return;
    }

    setFileName(file.name);
    setError(null);
    setIsLoading(true);

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const csvText = e.target?.result;
        const result = parseCSV(csvText);

        if (result.error) {
          setError(result.error);
          setIsLoading(false);
        } else {
          onDataLoaded(result);
          setError(null);
          setIsLoading(false);
        }
      } catch (err) {
        setError('Unable to read file. Please try again.');
        setIsLoading(false);
      }
    };

    reader.onerror = () => {
      setError('Unable to read file. Please try again.');
      setIsLoading(false);
    };

    reader.readAsText(file);
  };

  return (
    <div className="file-upload">
      <div className="file-upload-container">
        <label htmlFor="csv-file" className="file-upload-label">
          <span className="file-upload-icon">📁</span>
          <div className="file-upload-content">
            <span className="file-upload-title">
              {fileName ? fileName : 'Upload CSV File'}
            </span>
            <span className="file-upload-subtitle">
              Click to browse or drag and drop
            </span>
          </div>
        </label>
        <input
          id="csv-file"
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="file-upload-input"
        />
      </div>

      {isLoading && (
        <div className="file-upload-status">
          <div className="loading-spinner"></div>
          <span>Processing your data...</span>
        </div>
      )}

      {error && (
        <div className="file-upload-error">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <div className="file-upload-hint">
        <span className="hint-icon">💡</span>
        CSV must include: date, product, region, quantity, revenue
      </div>
    </div>
  );
}
