module.exports.validateRow = (row) => {
  const required = ["name", "phone", "joiningDate", "dueDate", "status", "feeAmount"];
  for (const f of required) if (!row[f]) return `${f} missing`;
  if (!["active", "inactive"].includes(row.status)) return "invalid status";
  return null;
};