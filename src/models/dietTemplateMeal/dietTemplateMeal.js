module.exports = (sequelize, DataTypes) => {
  const DietTemplateMeal = sequelize.define(
    "DietTemplateMeal",
    {
      mealType: DataTypes.ENUM(
        "BREAKFAST",
        "LUNCH",
        "DINNER",
        "SNACK"
      ),
      title: DataTypes.STRING,
      description: DataTypes.TEXT,
      calories: DataTypes.INTEGER,
      protein: DataTypes.DECIMAL(5,2),
      carbs: DataTypes.DECIMAL(5,2),
      fats: DataTypes.DECIMAL(5,2),
    },
    { underscored: true }
  );

  DietTemplateMeal.associate = (models) => {
    DietTemplateMeal.belongsTo(models.DietTemplate);
  };

  return DietTemplateMeal;
};
