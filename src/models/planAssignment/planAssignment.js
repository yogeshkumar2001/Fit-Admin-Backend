module.exports = (sequelize, DataTypes) => {
  const PlanAssignment = sequelize.define(
    "PlanAssignment",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      memberId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      workoutTemplateId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      dietTemplateId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      startDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },

      status: {
        type: DataTypes.ENUM(
          "ACTIVE",
          "PAUSED",
          "COMPLETED"
        ),
        defaultValue: "ACTIVE",
      },

      assignedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "plan_assignments",
      timestamps: true,
      underscored: true,
    }
  );

  PlanAssignment.associate = (models) => {
    PlanAssignment.belongsTo(models.Member, {
      foreignKey: "memberId",
      as: "member",
    });

    PlanAssignment.belongsTo(models.WorkoutTemplate, {
      foreignKey: "workoutTemplateId",
      as: "workoutTemplate",
    });

    PlanAssignment.belongsTo(models.DietTemplate, {
      foreignKey: "dietTemplateId",
      as: "dietTemplate",
    });

    PlanAssignment.belongsTo(models.User, {
      foreignKey: "assignedBy",
      as: "assignedByUser",
    });
  };

  return PlanAssignment;
};
