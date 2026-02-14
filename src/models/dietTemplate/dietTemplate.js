module.exports = (sequelize, DataTypes) => {
  const DietTemplate = sequelize.define(
    "DietTemplate",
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

      calories: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "diet_templates",
      timestamps: true,
      underscored: true,
    }
  );

  DietTemplate.associate = (models) => {
    DietTemplate.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "owner",
    });
  };

  return DietTemplate;
};
