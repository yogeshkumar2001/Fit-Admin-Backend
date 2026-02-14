const { sequelize, Owner, Gym } = require("../models");

async function seedGyms() {
  try {
    await sequelize.authenticate();

    const owner = await Owner.findOne({
      where: { email: "yogesh@gym.com" },
    });

    if (!owner) throw new Error("Owner not found");

    await Gym.bulkCreate(
      [
        {
          ownerId: owner.id,
          name: "Fit Zone Uttam Nagar",
        },
      ],
      { ignoreDuplicates: true }
    );

    console.log("Gyms seeded");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedGyms();
