const express = require("express");
const sequelize = require("./config/database");

const User = require("./models/User");
const Book = require("./models/Book");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json());

// Model relationship
User.hasMany(Book, {
  foreignKey: "UserId",
});

Book.belongsTo(User, {
  foreignKey: "UserId",
});

// Authentication routes
app.use("/api", authRoutes);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("MySQL Connected Successfully!");

    await sequelize.sync();
    console.log("Database Tables Created Successfully!");

    app.listen(3000, () => {
      console.log("Server running on http://localhost:3000");
    });
  } catch (error) {
    console.error("Database Error:", error.message);
  }
}

startServer();