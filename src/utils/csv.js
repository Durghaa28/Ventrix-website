// Exports a list of records as a CSV file that opens in Excel or Google Sheets.
// columns: [{ label: 'Column name', get: (row) => value }]
export function downloadCsv(fileName, rows, columns) {
  // Cells starting with = + - @ can run formulas in spreadsheets, so we prefix them with an apostrophe
  const escapeCell = (value) => {
    let text = String(value ?? '');
    if (/^[=+\-@]/.test(text)) {
      text = "'" + text;
    }
    return `"${text.replace(/"/g, '""')}"`;
  };

  const header = columns.map((column) => escapeCell(column.label)).join(',');
  const lines = rows.map((row) => columns.map((column) => escapeCell(column.get(row))).join(','));
  const csvText = [header, ...lines].join('\r\n');

  const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
