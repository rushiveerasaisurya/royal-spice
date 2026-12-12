/**
 * RFC-4180 compliant CSV parser for Google Sheets CSV exports.
 * Handles quoted fields, embedded commas, escaped quotes (""), and CRLF/LF newlines.
 */
export function parseCsv(csvText) {
  if (!csvText || typeof csvText !== 'string') {
    return [];
  }

  // Strip UTF-8 BOM if present
  const text = csvText.replace(/^\uFEFF/, '');
  const rows = [];
  let currentRow = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentField += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentField += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if (char === '\r' && nextChar === '\n') {
      currentRow.push(currentField.trim());
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
      i += 1;
    } else if (char === '\n' || char === '\r') {
      currentRow.push(currentField.trim());
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    rows.push(currentRow);
  }

  // Filter completely blank lines
  return rows.filter((row) => row.some((cell) => cell !== ''));
}

/**
 * Converts CSV rows into an array of objects keyed by normalized lowercase headers.
 */
export function csvToObjects(csvText) {
  const rows = parseCsv(csvText);
  if (rows.length < 2) {
    return [];
  }

  const headers = rows[0].map((header) =>
    header
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
  );

  return rows.slice(1).map((row) => {
    const record = {};
    headers.forEach((key, index) => {
      if (key) {
        record[key] = row[index] ?? '';
      }
    });
    return record;
  });
}
