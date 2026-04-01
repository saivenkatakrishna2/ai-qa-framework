const fs = require("fs");
const path = require("path");

function generateReport(results) {
  const timestamp = new Date().toLocaleString();
  const total = results.length;
  const passed = results.filter((r) => r.status === "pass").length;
  const failed = results.filter((r) => r.status === "fail").length;

  const rows = results.map((r) => {
    const screenshotAbs = path.resolve(r.screenshotPath);
    const imgBase64 = fs.existsSync(screenshotAbs)
      ? fs.readFileSync(screenshotAbs).toString("base64")
      : null;

    const imgTag = imgBase64
      ? `<img src="data:image/png;base64,${imgBase64}" alt="screenshot" onclick="this.classList.toggle('expanded')" />`
      : `<span class="no-img">No screenshot</span>`;

    return `
      <tr class="${r.status}">
        <td>${r.name}</td>
        <td><span class="badge ${r.type}">${r.type}</span></td>
        <td><span class="status ${r.status}">${r.status === "pass" ? "✅ PASS" : "❌ FAIL"}</span></td>
        <td>${r.errorMessage || "—"}</td>
        <td class="screenshot-cell">${imgTag}</td>
      </tr>`;
  }).join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>AI QA Test Report</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f0f2f5; color: #1a1a2e; }
    header { background: linear-gradient(135deg, #1a1a2e, #16213e); color: white; padding: 32px 40px; }
    header h1 { font-size: 28px; font-weight: 700; margin-bottom: 6px; }
    header p { font-size: 14px; opacity: 0.7; }
    .summary { display: flex; gap: 20px; padding: 24px 40px; background: white; border-bottom: 1px solid #e2e8f0; }
    .card { flex: 1; padding: 20px; border-radius: 12px; text-align: center; }
    .card.total { background: #eef2ff; }
    .card.pass { background: #f0fdf4; }
    .card.fail { background: #fff1f2; }
    .card .number { font-size: 36px; font-weight: 800; }
    .card.total .number { color: #4f46e5; }
    .card.pass .number { color: #16a34a; }
    .card.fail .number { color: #dc2626; }
    .card .label { font-size: 13px; color: #64748b; margin-top: 4px; }
    .table-wrap { padding: 24px 40px; }
    table { width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
    th { background: #1a1a2e; color: white; padding: 14px 16px; text-align: left; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; }
    td { padding: 14px 16px; border-bottom: 1px solid #f1f5f9; font-size: 14px; vertical-align: middle; }
    tr:last-child td { border-bottom: none; }
    tr.fail { background: #fff8f8; }
    .badge { padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .badge.happy_path { background: #dbeafe; color: #1d4ed8; }
    .badge.edge_case { background: #fef3c7; color: #b45309; }
    .badge.boundary { background: #ede9fe; color: #6d28d9; }
    .status { font-weight: 700; font-size: 13px; }
    .status.pass { color: #16a34a; }
    .status.fail { color: #dc2626; }
    .screenshot-cell img { width: 120px; border-radius: 6px; cursor: pointer; border: 1px solid #e2e8f0; transition: all 0.3s ease; }
    .screenshot-cell img.expanded { width: 400px; }
    footer { text-align: center; padding: 24px; font-size: 13px; color: #94a3b8; }
  </style>
</head>
<body>
  <header>
    <h1>🤖 AI-Powered QA Test Report</h1>
    <p>Generated on ${timestamp} · Powered by Claude AI + Playwright</p>
  </header>

  <div class="summary">
    <div class="card total"><div class="number">${total}</div><div class="label">Total Tests</div></div>
    <div class="card pass"><div class="number">${passed}</div><div class="label">Passed</div></div>
    <div class="card fail"><div class="number">${failed}</div><div class="label">Failed</div></div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Test Name</th>
          <th>Type</th>
          <th>Status</th>
          <th>Error</th>
          <th>Screenshot</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>

  <footer>AI QA Framework · Built with Claude API + Playwright</footer>
</body>
</html>`;

  const reportPath = "tests/generated/report.html";
  fs.writeFileSync(reportPath, html);
  console.log(`📊 HTML Report saved → ${reportPath}`);
  return reportPath;
}

module.exports = { generateReport };