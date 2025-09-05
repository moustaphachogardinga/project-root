const express = require("express");
const sequelize = require("./config/database");
const userRoutes = require("./routes/userRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);

app.use(errorHandler);

sequelize.sync().then(() => {
  app.listen(3000, () => console.log("🚀 Serveur démarré sur http://localhost:3000"));
});
