const express = require("express");
const multer = require("multer");
const XLSX = require("xlsx");
const { parse } = require("csv-parse/sync");

const { UploadJob } = require("../../models");
const { processUpload } = require("../../jobs/processUpload");
const { autoMapRow } = require("../../utils/autoMap");

const router = express.Router();
const upload = multer();

/* -----------------------------------
   PREVIEW API
   POST /members/preview
----------------------------------- */
router.post(
  "/preview",
  upload.single("file"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "File is required" });
      }

      let rows = [];

      if (req.file.originalname.endsWith(".csv")) {
        rows = parse(req.file.buffer, {
          columns: true,
          skip_empty_lines: true,
          trim: true,
        });
      } else {
        const wb = XLSX.read(req.file.buffer);
        const sheet = wb.Sheets[wb.SheetNames[0]];
        rows = XLSX.utils.sheet_to_json(sheet);
      }

      if (!rows.length) {
        return res.status(400).json({ error: "File is empty" });
      }

      const headers = Object.keys(rows[0]);

      // suggested mapping
      const suggestedMapping = {};
      headers.forEach((header) => {
        const mapped = autoMapRow({ [header]: "x" });
        const key = Object.keys(mapped)[0];
        if (key) suggestedMapping[header] = key;
      });

      res.json({
        headers,
        suggestedMapping,
        previewRows: rows.slice(0, 5),
      });
    } catch (err) {
      console.error("Preview error:", err);
      res.status(500).json({ error: "Preview failed" });
    }
  }
);

/* -----------------------------------
   FINAL UPLOAD (ASYNC JOB)
----------------------------------- */
router.post(
  "/file",
  upload.single("file"),
  async (req, res) => {
    try {
      // TEMP FIX: no auth yet
      const gymId = 1;

      if (!req.file) {
        return res.status(400).json({ error: "File is required" });
      }

      const job = await UploadJob.create({
        gymId,
        status: "pending",
      });

      processUpload(job.id, req.file, gymId);

      res.json({ jobId: job.id });
    } catch (err) {
      console.error("Upload error:", err);
      res.status(500).json({ error: "Upload failed" });
    }
  }
);

/* -----------------------------------
   JOB STATUS
----------------------------------- */
router.get("/:jobId/status", async (req, res) => {
  const job = await UploadJob.findByPk(req.params.jobId);
  res.json(job);
});

/* -----------------------------------
   FAILED FILE DOWNLOAD
----------------------------------- */
router.get("/:jobId/failed-file", async (req, res) => {
  const job = await UploadJob.findByPk(req.params.jobId);
  if (!job?.failedFilePath) {
    return res.status(404).json({ error: "No failed file" });
  }
  res.download(job.failedFilePath);
});


module.exports = router;
