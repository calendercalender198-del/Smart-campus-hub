/**
 * Export Utility Functions for PDF, CSV, Excel & Native Sharing
 */

export function exportToCSV(filename, dataArray) {
  if (!dataArray || !dataArray.length) {
    alert("No data available to export.");
    return;
  }

  const headers = Object.keys(dataArray[0]);
  const csvRows = [];
  csvRows.push(headers.join(","));

  for (const row of dataArray) {
    const values = headers.map((header) => {
      const escaped = ("" + (row[header] || "")).replace(/"/g, '\\"');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(","));
  }

  const csvString = csvRows.join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function printPDFReport(title, headers, rows) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow popups to generate the printable PDF document.");
    return;
  }

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title}</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 2rem; color: #1e293b; }
          .header { text-align: center; border-bottom: 2px solid #3b82f6; padding-bottom: 1rem; margin-bottom: 1.5rem; }
          .header h1 { margin: 0; color: #1e3a8a; font-size: 1.8rem; }
          .header p { margin: 0.25rem 0 0 0; color: #64748b; font-size: 0.9rem; }
          table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
          th { background-color: #f1f5f9; color: #334155; text-align: left; padding: 0.75rem; font-size: 0.85rem; border-bottom: 2px solid #cbd5e1; }
          td { padding: 0.75rem; font-size: 0.85rem; border-bottom: 1px solid #e2e8f0; }
          tr:nth-child(even) { background-color: #f8fafc; }
          .footer { margin-top: 2rem; text-align: right; font-size: 0.75rem; color: #94a3b8; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Smart Campus Hub — Official Report</h1>
          <p>${title} · Generated on ${new Date().toLocaleDateString()}</p>
        </div>
        <table>
          <thead>
            <tr>
              ${headers.map((h) => `<th>${h}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (row) => `
              <tr>
                ${row.map((cell) => `<td>${cell}</td>`).join("")}
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
        <div class="footer">
          Verified Digital Document · University ERP System
        </div>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
}
