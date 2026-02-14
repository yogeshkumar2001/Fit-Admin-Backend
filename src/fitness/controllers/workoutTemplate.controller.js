const { WorkoutTemplate } = require("../../models");

exports.createWorkoutTemplate = async (req, res) => {
  console.log(req)
  const { name, goal, level, daysPerWeek, durationWeeks } = req.body;

  if (!name || !goal || !level) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const template = await WorkoutTemplate.create({
    name,
    goal,
    level,
    daysPerWeek,
    durationWeeks,
    createdBy: req.body.userId,
  });

  res.status(201).json(template);
};

exports.getWorkoutTemplates = async (req, res) => {
  const { goal } = req.query;

  const where = {};
  if (goal) where.goal = goal;

  const templates = await WorkoutTemplate.findAll({ where });
  res.json(templates);
};
