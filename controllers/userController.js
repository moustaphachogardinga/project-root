const sequelize = require("../config/database");
const UserModel = require("../models/User");
const User = UserModel(sequelize);

exports.register = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ message: "Utilisateur créé", user });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ error: "Utilisateur non trouvé" });
    }

    const isValid = await user.checkPassword(password);
    if (!isValid) {
      return res.status(401).json({ error: "Mot de passe incorrect" });
    }

    res.json({ message: "Connexion réussie", user });
  } catch (err) {
    next(err);
  }
};
