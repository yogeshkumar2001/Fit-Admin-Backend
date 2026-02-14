const { DietTemplate, DietTemplateMeal } = require("../../models");

exports.addMealToDiet = async (req, res) => {
  const { templateId } = req.params;
  const {
    mealType,
    title,
    description,
    calories,
    protein,
    carbs,
    fats,
  } = req.body;

  const template = await DietTemplate.findByPk(templateId);
  if (!template) return res.status(404).json({ message: "Template not found" });

  const meal = await DietTemplateMeal.create({
    dietTemplateId: templateId,
    mealType,
    title,
    description,
    calories,
    protein,
    carbs,
    fats,
  });

  res.status(201).json(meal);
};

exports.getFullDietTemplate = async (req, res) => {
  const { templateId } = req.params;

  const template = await DietTemplate.findByPk(templateId, {
    include: [DietTemplateMeal],
  });

  if (!template) return res.status(404).json({ message: "Not found" });

  res.json(template);
};
