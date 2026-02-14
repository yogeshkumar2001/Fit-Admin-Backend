module.exports = (sequelize, DataTypes) => {
  const WorkoutDayExercise = sequelize.define(
    "WorkoutDayExercise",
    {
      exerciseName: DataTypes.STRING,
      sets: DataTypes.INTEGER,
      reps: DataTypes.STRING,
      restSeconds: DataTypes.INTEGER,
      orderIndex: DataTypes.INTEGER,
    },
    { underscored: true }
  );

  WorkoutDayExercise.associate = (models) => {
    WorkoutDayExercise.belongsTo(models.WorkoutTemplateDay);
  };

  return WorkoutDayExercise;
};
