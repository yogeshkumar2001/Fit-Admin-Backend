// jobs/processUpload.js
const XLSX = require("xlsx");
const { parseFile } = require("../utils/fileParser");
const { Member, UploadJob, sequelize } = require("../models");
const { autoMapRow } = require("../utils/autoMap");
const { validateRow } = require("../utils/validateRow");
const { upsertMemberSafe } = require("../services/memberUpsert");

module.exports.processUpload = async (jobId, file, gymId) => {
  await UploadJob.update({ status: "processing" }, { where: { id: jobId } });

  const rows = parseFile(file);
  let success = 0;
  const failed = [];

  for (let i = 0; i < rows.length; i++) {
    try {
      const row = autoMapRow(rows[i]);
      const err = validateRow(row);
      if (err) throw new Error(err);

      await upsertMemberSafe(row, gymId);
      success++;
    } catch (e) {
      failed.push({ row: i + 2, ...rows[i], reason: e.message });
    }
  }

  let failedFilePath = null;
  if (failed.length) {
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(failed), "Failed");
    failedFilePath = `uploads/failed_${jobId}.xlsx`;
    XLSX.writeFile(wb, failedFilePath);
  }

  await UploadJob.update({
    status: success ? "completed" : "failed",
    totalRows: rows.length,
    successRows: success,
    failedRows: failed.length,
    failedFilePath,
  }, { where: { id: jobId } });
};
