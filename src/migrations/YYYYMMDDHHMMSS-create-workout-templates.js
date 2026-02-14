"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("workout_templates", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      goal: {
        type: Sequelize.ENUM(
          "CUTTING",
          "GAINING",
          "MUSCLE_GAIN"
        ),
        allowNull: false,
      },

      level: {
        type: Sequelize.ENUM(
          "BEGINNER",
          "INTERMEDIATE",
          "ADVANCED"
        ),
        allowNull: false,
      },

      days_per_week: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      duration_weeks: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      created_by: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("workout_templates");
  },
};
