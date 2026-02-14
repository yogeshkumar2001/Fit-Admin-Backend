module.exports = (sequelize, DataTypes) => {
  const MemberFitnessProfile = sequelize.define(
    "MemberFitnessProfile",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      memberId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
      },

      heightCm: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      currentWeight: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
      },

      targetWeight: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
      },

      bmi: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true,
      },

      bmiCategory: {
        type: DataTypes.ENUM(
          "UNDERWEIGHT",
          "NORMAL",
          "OVERWEIGHT",
          "OBESE"
        ),
        allowNull: true,
      },

      goal: {
        type: DataTypes.ENUM(
          "CUTTING",
          "GAINING",
          "MUSCLE_GAIN"
        ),
        allowNull: true,
      },

      activityLevel: {
        type: DataTypes.ENUM("LOW", "MEDIUM", "HIGH"),
        allowNull: true,
      },
    },
    {
      tableName: "member_fitness_profiles",
      timestamps: true,
      underscored: true,
    }
  );

  MemberFitnessProfile.associate = (models) => {
    MemberFitnessProfile.belongsTo(models.Member, {
      foreignKey: "memberId",
      as: "member",
      onDelete: "CASCADE",
    });
  };

  return MemberFitnessProfile;
};
