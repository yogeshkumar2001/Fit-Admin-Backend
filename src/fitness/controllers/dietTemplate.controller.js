const { DietTemplate } = require("../../models");

exports.createDietTemplate = async (req, res) => {
  const { name, goal, calories } = req.body;

  if (!name || !goal || !calories) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const template = await DietTemplate.create({
    name,
    goal,
    calories,
    createdBy: req.body.userId,
  });

  res.status(201).json(template);
};

exports.getDietTemplates = async (req, res) => {
  const { goal } = req.query;

  const where = {};
  if (goal) where.goal = goal;

  const templates = await DietTemplate.findAll({ where });
  res.json(templates);
};
