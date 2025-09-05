const sequelize = require("../config/database");
const UserModel = require("../models/User");
const User = UserModel(sequelize);

(async () => {
  try {
    await sequelize.sync({ force: true });

    console.log("✅ Base synchronisée");

    const user1 = await User.create({
      email: "test@example.com",
      password: "secret123"
    });
    console.log("Utilisateur créé :", user1.toJSON());

    try {
      await User.create({ email: "test@example.com", password: "anotherpass" });
    } catch (error) {
      console.error("Erreur email unique :", error.errors[0].message);
    }

    try {
      await User.create({ email: "bad-email", password: "secret123" });
    } catch (error) {
      console.error("Erreur email invalide :", error.errors[0].message);
    }

  } catch (err) {
    console.error("Erreur générale :", err);
  } finally {
    await sequelize.close();
  }
})();
