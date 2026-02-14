"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("plan_assignments", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      member_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "members",
          key: "id",
        },
      },

      workout_template_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "workout_templates",
          key: "id",
        },
      },

      diet_template_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "diet_templates",
          key: "id",
        },
      },

      start_date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },

      status: {
        type: Sequelize.ENUM(
          "ACTIVE",
          "PAUSED",
          "COMPLETED"
        ),
        defaultValue: "ACTIVE",
      },

      assigned_by: {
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
    await queryInterface.dropTable("plan_assignments");
  },
};
