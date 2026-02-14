const { sequelize, Gym, Member } = require("../models");

async function seedMembers() {
  try {
    await sequelize.authenticate();

    const gym = await Gym.findOne();
    if (!gym) throw new Error("Gym not found");

    await Member.bulkCreate(
      [
        {
          gymId: gym.id,
          name: "Test Member",
          phone: "9999999999",
          joiningDate: "2025-01-01",
          dueDate: "2025-01-31",
          status: "active",
          feeAmount: 1500,
          lastPaymentDate: "2025-01-01",
        },
      ],
      { ignoreDuplicates: true }
    );

    console.log("Members seeded");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedMembers();
