const MAP = require("./columnMap");

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

module.exports.autoMapRow = (row) => {
  const mapped = {};
  for (const key in MAP) {
    for (const col in row) {
      if (MAP[key].some(a => norm(a) === norm(col))) {
        mapped[key] = row[col];
      }
    }
  }
  return mapped;
};