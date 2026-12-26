import type { BatteryReport, ReportRow, ReportSection } from './create-report';

/** The report as a page to print. It loads nothing from the internet. */
export function reportHtml(report: BatteryReport, language: string): string {
  const { title, subtitle, status, sections, footer } = report;
  return `<!DOCTYPE html>
<html lang="${escape(language)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<style>${STYLE}</style>
</head>
<body>
<header><p class="brand">Battspan</p><h1>${escape(title)}</h1><p class="soft">${escape(subtitle)}</p></header>
<div class="status ${status.tone ?? ''}"><h2>${escape(status.title)}</h2><p>${escape(status.body)}</p><p class="soft">${escape(status.confidence)}</p></div>
${sections.map(section).join('\n')}
<footer>${footer.map((text) => `<p>${escape(text)}</p>`).join('')}</footer>
</body>
</html>`;
}

function section({ title, rows, notes, items }: ReportSection): string {
  return [
    `<section><h2>${escape(title)}</h2>`,
    rows?.length ? `<table>${rows.map(row).join('')}</table>` : '',
    ...(notes ?? []).map((note) => `<p>${escape(note)}</p>`),
    items ? `<ul>${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>` : '',
    '</section>',
  ].join('');
}

function row({ label, detail, value, tone }: ReportRow): string {
  const small = detail ? `<br><small>${escape(detail)}</small>` : '';
  return `<tr><td>${escape(label)}${small}</td><td class="value ${tone ?? ''}">${escape(value)}</td></tr>`;
}

function escape(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const STYLE = `
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; color: #11181c; font: 12px/1.45 -apple-system, "Helvetica Neue", Arial, sans-serif; }
h1 { margin: 0; font-size: 26px; line-height: 1.2; }
h2 { margin: 0 0 6px; font-size: 15px; break-after: avoid; }
p { margin: 0 0 6px; }
.brand { color: #17607a; font-weight: 700; }
.soft, small, footer { color: #5a636b; }
small { font-size: 10px; }
.status { margin: 16px 0; padding: 12px 14px; border: 1.5px solid #828c95; border-radius: 8px; break-inside: avoid; }
.status.danger { border-color: #b3261e; }
.status.warning { border-color: #855000; }
.danger, .danger h2 { color: #b3261e; }
.warning, .warning h2 { color: #855000; }
.status p { color: #11181c; }
section { margin-top: 18px; }
table { width: 100%; margin-bottom: 8px; border-collapse: collapse; }
tr { break-inside: avoid; }
td { padding: 6px 0; border-bottom: 1px solid #e1e4e8; vertical-align: top; }
.value { padding-left: 16px; text-align: right; font-weight: 600; }
ul { margin: 0; padding-left: 18px; }
li { margin-bottom: 4px; break-inside: avoid; }
footer { margin-top: 22px; padding-top: 10px; border-top: 1px solid #828c95; font-size: 10px; }
`;
