const {
  PlanAssignment,
  WorkoutTemplate,
  DietTemplate,
  WorkoutTemplateDay,
  WorkoutDayExercise,
  DietTemplateMeal,
} = require("../../models");

exports.assignPlan = async (req, res) => {
  const { memberId } = req.params;
  const { workoutTemplateId, dietTemplateId, startDate } = req.body;

  if (!workoutTemplateId || !dietTemplateId || !startDate) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const workout = await WorkoutTemplate.findByPk(workoutTemplateId);
  const diet = await DietTemplate.findByPk(dietTemplateId);

  if (!workout || !diet) {
    return res.status(400).json({ message: "Invalid template" });
  }

  const assignment = await PlanAssignment.create({
    memberId,
    workoutTemplateId,
    dietTemplateId,
    startDate,
    assignedBy: req.body.userId,
  });

  res.status(201).json(assignment);
};

exports.getActivePlan = async (req, res) => {
  const { memberId } = req.params;

  const plan = await PlanAssignment.findOne({
    where: { memberId, status: "ACTIVE" },
    include: [
      {
        model: WorkoutTemplate,
        include: {
          model: WorkoutTemplateDay,
          include: [WorkoutDayExercise],
        },
      },
      {
        model: DietTemplate,
        include: [DietTemplateMeal],
      },
    ],
  });

  if (!plan) return res.json(null);

  res.json(plan);
};
