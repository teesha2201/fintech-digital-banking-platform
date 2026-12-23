
type CSVValue = string | number;

export function exportToCSV<T extends Record<string, CSVValue>>(
  data: T[],
  headers: readonly { key: keyof T; label: string }[],
  fileName: string
) {
  const escapeCSVValue = (value: CSVValue) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const headerRow = headers
    .map((header) => escapeCSVValue(header.label))
    .join(",");

  const dataRows = data.map((item) =>
    headers
      .map((header) => escapeCSVValue(item[header.key]))
      .join(",")
  );

  const csvContent = [headerRow, ...dataRows].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
