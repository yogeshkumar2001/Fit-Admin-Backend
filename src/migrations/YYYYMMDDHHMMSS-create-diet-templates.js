"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("diet_templates", {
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

      calories: {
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
    await queryInterface.dropTable("diet_templates");
  },
};
