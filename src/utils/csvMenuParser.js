function parseCsvRows(csvText = "") {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let index = 0; index < csvText.length; index += 1) {
    const char = csvText[index];
    const next = csvText[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      field += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      row.push(field);
      field = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(field);
      if (row.some((value) => String(value).trim())) rows.push(row);
      row = [];
      field = "";
      continue;
    }

    field += char;
  }

  row.push(field);
  if (row.some((value) => String(value).trim())) rows.push(row);
  return rows;
}

function splitList(value = "") {
  return String(value || "")
    .split(/[;,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function isAvailable(value) {
  return !["false", "no", "0", "unavailable"].includes(String(value || "").trim().toLowerCase());
}

export function parseMenuCsv(csvText = "") {
  const rows = parseCsvRows(csvText);
  const [header = [], ...dataRows] = rows;
  const normalizedHeader = header.map((name) => String(name || "").trim());

  return dataRows
    .map((row, index) => {
      const record = Object.fromEntries(normalizedHeader.map((key, columnIndex) => [key || `extra_${columnIndex}`, row[columnIndex] || ""]));
      return {
        id: `${record.category || "menu"}-${record.name || index}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        name: String(record.name || "").trim(),
        description: String(record.description || "").trim(),
        price: Number(record.price || 0),
        category: String(record.category || "Menu").trim(),
        isAvailable: isAvailable(record.isAvailable),
        tags: splitList(record.tags),
        includedSides: splitList(record.includedSides),
        extraChargeSides: splitList(record.extraChargeSides),
      };
    })
    .filter((item) => item.name && item.isAvailable);
}

export function groupMenuByCategory(items = []) {
  return items.reduce((groups, item) => {
    const category = item.category || "Menu";
    if (!groups[category]) groups[category] = [];
    groups[category].push(item);
    return groups;
  }, {});
}
