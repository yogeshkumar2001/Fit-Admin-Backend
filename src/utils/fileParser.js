const XLSX = require("xlsx");
const { parse } = require("csv-parse/sync");

module.exports.parseFile = (file) => {
  if (file.originalname.endsWith(".csv")) {
    return parse(file.buffer, { columns: true, trim: true });
  }
  const wb = XLSX.read(file.buffer);
  return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
};