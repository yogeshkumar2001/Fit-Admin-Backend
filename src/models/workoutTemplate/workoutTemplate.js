module.exports = (sequelize, DataTypes) => {
  const WorkoutTemplate = sequelize.define(
    "WorkoutTemplate",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      goal: {
        type: DataTypes.ENUM(
          "CUTTING",
          "GAINING",
          "MUSCLE_GAIN"
        ),
        allowNull: false,
      },

      level: {
        type: DataTypes.ENUM(
          "BEGINNER",
          "INTERMEDIATE",
          "ADVANCED"
        ),
        allowNull: false,
      },

      daysPerWeek: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      durationWeeks: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "workout_templates",
      timestamps: true,
      underscored: true,
    }
  );

  WorkoutTemplate.associate = (models) => {
    WorkoutTemplate.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "owner",
    });
  };

  return WorkoutTemplate;
};
