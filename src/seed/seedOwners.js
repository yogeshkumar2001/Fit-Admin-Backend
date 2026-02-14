const { sequelize, Owner } = require("../models");

async function seedOwners() {
  try {
    await sequelize.authenticate();

    await Owner.bulkCreate(
      [
        {
          name: "Yogesh",
          email: "yogesh@gym.com",
        },
      ],
      { ignoreDuplicates: true }
    );

    console.log("Owners seeded");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedOwners();
