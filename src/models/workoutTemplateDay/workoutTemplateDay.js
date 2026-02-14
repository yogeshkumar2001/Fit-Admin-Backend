module.exports = (sequelize, DataTypes) => {
  const WorkoutTemplateDay = sequelize.define(
    "WorkoutTemplateDay",
    {
      dayNumber: DataTypes.INTEGER,
      title: DataTypes.STRING,
      notes: DataTypes.TEXT,
    },
    { underscored: true }
  );

  WorkoutTemplateDay.associate = (models) => {
    WorkoutTemplateDay.belongsTo(models.WorkoutTemplate);
    WorkoutTemplateDay.hasMany(models.WorkoutDayExercise);
  };

  return WorkoutTemplateDay;
};
