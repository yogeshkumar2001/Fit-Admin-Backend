module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addIndex("members", ["gymId"]);
    await queryInterface.addIndex("members", ["gymId", "status"]);
    await queryInterface.addIndex("members", ["gymId", "dueDate"]);
    await queryInterface.addIndex("members", ["gymId", "lastPaymentDate"]);
  },

  async down(queryInterface) {
    await queryInterface.removeIndex("members", ["gymId"]);
    await queryInterface.removeIndex("members", ["gymId", "status"]);
    await queryInterface.removeIndex("members", ["gymId", "dueDate"]);
    await queryInterface.removeIndex("members", ["gymId", "lastPaymentDate"]);
  },
};
