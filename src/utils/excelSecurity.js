/**
 * Excel File Security Utilities (Frontend)
 * Provides security measures for Excel file handling to mitigate xlsx vulnerabilities
 */

import * as XLSX from 'xlsx';

// Security constants
const MAX_EXCEL_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_ROWS = 100000; // Maximum rows allowed
const MAX_COLS = 1000; // Maximum columns allowed
const MAX_SHEETS = 50; // Maximum sheets allowed
const MAX_CELL_LENGTH = 10000; // Maximum characters per cell

/**
 * Validate Excel file
 * @param {File} file - Excel file object
 * @returns {Object} { valid: boolean, error: string }
 */
export function validateExcelFile(file) {
  // Check file exists
  if (!file) {
    return { valid: false, error: 'No file provided' };
  }

  // Check file size
  if (file.size === 0) {
    return { valid: false, error: 'Empty file' };
  }

  if (file.size > MAX_EXCEL_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds maximum allowed size of ${MAX_EXCEL_FILE_SIZE / 1024 / 1024}MB`
    };
  }

  // Check file type
  const allowedTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
    'application/vnd.ms-excel', // .xls
    'application/octet-stream' // fallback
  ];

  const allowedExtensions = ['.xlsx', '.xls'];
  const fileName = file.name.toLowerCase();
  const hasValidExtension = allowedExtensions.some(ext => fileName.endsWith(ext));

  if (!hasValidExtension && file.type && !allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Only Excel files (.xlsx, .xls) are allowed'
    };
  }

  return { valid: true };
}

/**
 * Safely read Excel file with security checks
 * @param {ArrayBuffer} data - File data as ArrayBuffer
 * @param {Object} options - Reading options
 * @returns {Object} Workbook object
 */
export function safeReadExcel(data, options = {}) {
  try {
    // Validate data size
    if (!data || data.byteLength === 0) {
      throw new Error('Empty file data');
    }

    if (data.byteLength > MAX_EXCEL_FILE_SIZE) {
      throw new Error(`File size exceeds maximum allowed size of ${MAX_EXCEL_FILE_SIZE / 1024 / 1024}MB`);
    }

    // Set safe reading options
    const safeOptions = {
      type: 'array',
      cellDates: false, // Disable date parsing to prevent issues
      cellNF: false, // Disable number format parsing
      cellStyles: false, // Disable style parsing
      sheetStubs: false, // Don't create stubs for missing cells
      ...options
    };

    // Read workbook
    const workbook = XLSX.read(data, safeOptions);

    // Validate workbook structure
    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      throw new Error('Excel file contains no sheets');
    }

    // Limit number of sheets
    if (workbook.SheetNames.length > MAX_SHEETS) {
      throw new Error(`Excel file contains too many sheets (maximum ${MAX_SHEETS} allowed)`);
    }

    // Validate each sheet
    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];
      if (!sheet || !sheet['!ref']) continue;

      const range = XLSX.utils.decode_range(sheet['!ref']);
      const rowCount = range.e.r - range.s.r + 1;
      const colCount = range.e.c - range.s.c + 1;

      if (rowCount > MAX_ROWS) {
        throw new Error(`Sheet "${sheetName}" exceeds maximum rows (${MAX_ROWS})`);
      }

      if (colCount > MAX_COLS) {
        throw new Error(`Sheet "${sheetName}" exceeds maximum columns (${MAX_COLS})`);
      }
    }

    return workbook;
  } catch (error) {
    // Re-throw with security context
    if (error.message.includes('maximum') || error.message.includes('exceeds') || error.message.includes('Invalid')) {
      throw error;
    }
    throw new Error(`Excel file processing failed: ${error.message}`);
  }
}

/**
 * Safely convert sheet to JSON with security checks
 * @param {Object} worksheet - Worksheet object
 * @param {Object} options - Conversion options
 * @returns {Array} Array of objects
 */
export function safeSheetToJson(worksheet, options = {}) {
  try {
    if (!worksheet || !worksheet['!ref']) {
      return [];
    }

    const range = XLSX.utils.decode_range(worksheet['!ref']);
    const rowCount = range.e.r - range.s.r + 1;

    if (rowCount > MAX_ROWS) {
      throw new Error(`Sheet exceeds maximum rows (${MAX_ROWS})`);
    }

    // Convert to JSON with safe options
    const safeOptions = {
      header: options.header || 1,
      defval: '',
      raw: false, // Don't use raw values
      ...options
    };

    const jsonData = XLSX.utils.sheet_to_json(worksheet, safeOptions);

    // Sanitize data
    return jsonData.map((row, index) => {
      if (Array.isArray(row)) {
        // Handle array rows (when header: 1 is used)
        return row.slice(0, MAX_COLS).map(value => {
          let sanitizedValue = value;
          if (value !== null && value !== undefined) {
            if (typeof value === 'string') {
              sanitizedValue = value.substring(0, MAX_CELL_LENGTH);
            } else if (typeof value === 'object') {
              sanitizedValue = JSON.stringify(value).substring(0, MAX_CELL_LENGTH);
            }
          }
          return sanitizedValue;
        });
      }

      const sanitizedRow = {};
      let colCount = 0;

      for (const [key, value] of Object.entries(row)) {
        // Limit columns
        if (colCount >= MAX_COLS) {
          break;
        }

        // Sanitize key
        const sanitizedKey = String(key).replace(/[^\w\s-]/g, '').substring(0, 100);

        // Sanitize value
        let sanitizedValue = value;
        if (value !== null && value !== undefined) {
          if (typeof value === 'string') {
            // Limit string length
            sanitizedValue = value.substring(0, MAX_CELL_LENGTH);
          } else if (typeof value === 'object') {
            // Convert objects to JSON string, limit length
            sanitizedValue = JSON.stringify(value).substring(0, MAX_CELL_LENGTH);
          }
        }

        sanitizedRow[sanitizedKey] = sanitizedValue;
        colCount++;
      }

      return sanitizedRow;
    });
  } catch (error) {
    throw new Error(`Excel data conversion failed: ${error.message}`);
  }
}

/**
 * Safely write Excel file with security checks
 * @param {Object} workbook - Workbook object
 * @param {string} filename - Output filename
 */
export function safeWriteExcel(workbook, filename) {
  try {
    // Validate workbook
    if (!workbook || !workbook.SheetNames || workbook.SheetNames.length === 0) {
      throw new Error('Invalid workbook: no sheets found');
    }

    // Limit number of sheets
    if (workbook.SheetNames.length > MAX_SHEETS) {
      throw new Error(`Workbook contains too many sheets (maximum ${MAX_SHEETS} allowed)`);
    }

    // Validate sheet sizes before writing
    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];
      if (!sheet || !sheet['!ref']) continue;

      const range = XLSX.utils.decode_range(sheet['!ref']);
      const rowCount = range.e.r - range.s.r + 1;
      const colCount = range.e.c - range.s.c + 1;

      if (rowCount > MAX_ROWS) {
        throw new Error(`Sheet "${sheetName}" exceeds maximum rows (${MAX_ROWS})`);
      }

      if (colCount > MAX_COLS) {
        throw new Error(`Sheet "${sheetName}" exceeds maximum columns (${MAX_COLS})`);
      }
    }

    // Write file
    XLSX.writeFile(workbook, filename);
  } catch (error) {
    throw new Error(`Excel file generation failed: ${error.message}`);
  }
}

export const EXCEL_SECURITY_CONSTANTS = {
  MAX_EXCEL_FILE_SIZE,
  MAX_ROWS,
  MAX_COLS,
  MAX_SHEETS,
  MAX_CELL_LENGTH
};
