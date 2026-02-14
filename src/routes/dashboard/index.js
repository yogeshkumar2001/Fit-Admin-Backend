const express = require("express");
const { getDashboardSummary } = require("./services");

const router = express.Router();

router.get("/summary", async (req, res) => {
  try {
    const gymId = 1; // TEMP (replace with JWT later)
  // const gymId = req.user.gymId;

  const { status, search, from, to } = req.query;

  const data = await getDashboardSummary(gymId, {
    status,
    search,
    from,
    to,
  });

  res.json(data);
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ error: "Failed to load dashboard" });
  }
});

module.exports = router;
// module.exports.getSummary = async (req, res) => {
//   const gymId = req.user.gymId;

//   const { status, search, from, to } = req.query;

//   const data = await dashboardService.getDashboardSummary(gymId, {
//     status,
//     search,
//     from,
//     to,
//   });

//   res.json(data);
// };