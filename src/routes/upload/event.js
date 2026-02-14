const express = require("express");
const router = express.Router();
const { UploadJob } = require("../../models");

router.get("/upload/:jobId/events", async (req, res) => {
  const { jobId } = req.params;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  let closed = false;

  const close = () => {
    if (closed) return;
    closed = true;
    clearInterval(interval);
    res.end();
  };

  const sendUpdate = async () => {
    try {
      const job = await UploadJob.findByPk(jobId);

      if (!job) {
        res.write(`data: ${JSON.stringify({ error: "Job not found" })}\n\n`);
        return close();
      }

      res.write(`data: ${JSON.stringify(job)}\n\n`);

      if (job.status === "completed" || job.status === "failed") {
        close();
      }
    } catch (err) {
      res.write(`data: ${JSON.stringify({ error: "SSE error" })}\n\n`);
      close();
    }
  };

  const interval = setInterval(sendUpdate, 1000);
  req.on("close", close);
});

module.exports = router;
