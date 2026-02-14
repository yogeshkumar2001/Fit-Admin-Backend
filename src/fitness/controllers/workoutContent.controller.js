const {
  WorkoutTemplate,
  WorkoutTemplateDay,
  WorkoutDayExercise,
} = require("../../models");

/* Create workout day */
exports.createWorkoutDay = async (req, res) => {
  const { templateId } = req.params;
  const { dayNumber, title, notes } = req.body;

  const template = await WorkoutTemplate.findByPk(templateId);
  if (!template) return res.status(404).json({ message: "Template not found" });

  const day = await WorkoutTemplateDay.create({
    workoutTemplateId: templateId,
    dayNumber,
    title,
    notes,
  });

  res.status(201).json(day);
};

/* Add exercise to day */
exports.addExerciseToDay = async (req, res) => {
  const { dayId } = req.params;
  const { exerciseName, sets, reps, restSeconds, orderIndex } = req.body;

  const exercise = await WorkoutDayExercise.create({
    workoutTemplateDayId: dayId,
    exerciseName,
    sets,
    reps,
    restSeconds,
    orderIndex,
  });

  res.status(201).json(exercise);
};

/* Get full workout template */
exports.getFullWorkoutTemplate = async (req, res) => {
  const { templateId } = req.params;

  const template = await WorkoutTemplate.findByPk(templateId, {
    include: {
      model: WorkoutTemplateDay,
      include: [WorkoutDayExercise],
    },
  });

  if (!template) return res.status(404).json({ message: "Not found" });

  res.json(template);
};
