import Papa from 'papaparse';

const REQUIRED_COLUMNS = ['date', 'product', 'region', 'quantity', 'revenue'];

/**
 * Parse CSV text into sales records
 * @param {string} csvText - CSV file content
 * @returns {Array|Object} Array of sales records or error object
 */
export function parseCSV(csvText) {
  if (!csvText || csvText.trim().length === 0) {
    return { error: 'Empty file or no data rows found' };
  }

  const parseResult = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim().toLowerCase(),
  });

  if (parseResult.errors.length > 0) {
    return { error: `CSV parsing error: ${parseResult.errors[0].message}` };
  }

  const data = parseResult.data;
  
  if (data.length === 0) {
    return { error: 'Empty file or no data rows found' };
  }

  // Check for required columns
  const headers = Object.keys(data[0]);
  const missingColumns = REQUIRED_COLUMNS.filter(col => !headers.includes(col));
  
  if (missingColumns.length > 0) {
    return { error: `Missing required column: ${missingColumns[0]}` };
  }

  // Parse and validate each row
  const records = [];
  
  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    const rowNum = i + 2; // +2 because of header row and 0-based index

    // Validate and parse date
    const dateStr = row.date?.trim();
    if (!dateStr) {
      return { error: `Invalid date format in row ${rowNum}: empty date` };
    }
    
    const date = parseDate(dateStr);
    if (!date || isNaN(date.getTime())) {
      return { error: `Invalid date format in row ${rowNum}: ${dateStr}` };
    }

    // Validate product
    const product = row.product?.trim();
    if (!product) {
      return { error: `Empty product in row ${rowNum}` };
    }

    // Validate region
    const region = row.region?.trim();
    if (!region) {
      return { error: `Empty region in row ${rowNum}` };
    }

    // Validate and parse quantity
    const quantity = parseFloat(row.quantity);
    if (isNaN(quantity) || quantity < 0) {
      return { error: `Invalid number in row ${rowNum}, column quantity: ${row.quantity}` };
    }

    // Validate and parse revenue
    const revenue = parseFloat(row.revenue);
    if (isNaN(revenue) || revenue < 0) {
      return { error: `Invalid number in row ${rowNum}, column revenue: ${row.revenue}` };
    }

    records.push({
      date,
      product,
      region,
      quantity: Math.round(quantity), // Ensure integer for quantity
      revenue,
    });
  }

  return records;
}

function parseDate(dateStr) {
  // Try ISO 8601 format (YYYY-MM-DD)
  let date = new Date(dateStr);
  if (!isNaN(date.getTime())) {
    return date;
  }

  // Try MM/DD/YYYY format
  const mmddyyyy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
  const match1 = dateStr.match(mmddyyyy);
  if (match1) {
    const [, month, day, year] = match1;
    date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    if (!isNaN(date.getTime())) {
      return date;
    }
  }

  // Try DD/MM/YYYY format
  const ddmmyyyy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
  const match2 = dateStr.match(ddmmyyyy);
  if (match2) {
    const [, day, month, year] = match2;
    date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    if (!isNaN(date.getTime())) {
      return date;
    }
  }

  return null;
}
