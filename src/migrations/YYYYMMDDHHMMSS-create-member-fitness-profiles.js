"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("member_fitness_profiles", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      member_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true,
        references: {
          model: "members",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      height_cm: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      current_weight: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
      },

      target_weight: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
      },

      bmi: {
        type: Sequelize.DECIMAL(4, 2),
        allowNull: true,
      },

      bmi_category: {
        type: Sequelize.ENUM(
          "UNDERWEIGHT",
          "NORMAL",
          "OVERWEIGHT",
          "OBESE"
        ),
        allowNull: true,
      },

      goal: {
        type: Sequelize.ENUM(
          "CUTTING",
          "GAINING",
          "MUSCLE_GAIN"
        ),
        allowNull: true,
      },

      activity_level: {
        type: Sequelize.ENUM("LOW", "MEDIUM", "HIGH"),
        allowNull: true,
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
    await queryInterface.dropTable("member_fitness_profiles");
  },
};
