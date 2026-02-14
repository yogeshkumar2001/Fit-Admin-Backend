require("dotenv").config();
const app = require("./app");
const { sequelize } = require("./src/models");

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    // (async () => {
    //   await sequelize.sync({ alter: true });
    // })(); 
    await sequelize.authenticate();
    console.log("DB connected");

    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
})();
