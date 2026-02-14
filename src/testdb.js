const { sequelize, Member } = require("./models/");

async function testDb() {
  try {
    await sequelize.authenticate();
    console.log("DB connected");

    const member = await Member.findOne();
    console.log("Member:", member?.toJSON() || "No data");

    process.exit(0);
  } catch (err) {
    console.error("DB error:", err);
    process.exit(1);
  }
}

testDb();
