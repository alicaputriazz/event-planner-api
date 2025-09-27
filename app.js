const express = require("express");
const body_parser = require("body-parser");
const app = express();

// middleware
// untuk baca inputan dari User
app.use(body_parser.json());
app.use(express.urlencoded({ extended: true }));

// routes
const authRoutes = require("./routes/auth");
const eventRoutes = require("./routes/event");
const eventInviteRoutes = require("./routes/event-inivite");

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/events/invites", eventInviteRoutes);

// database connection
const sequelize = require("./config/database");
require("./models/User");
require("./models/Event");
require("./models/Event-Invite");
require("./models/Event-Guest");

// koneksi ke database
sequelize
  .authenticate()
  .then(() => console.log("Database connected"))
  .catch((err) => console.log("Database failed to connected", err));

// menyatukan model database dan menjalankannya
// memastikan server dijalankan, setelah database berjalan
sequelize
  .sync({ force: false })
  .then(() => {
    console.log("Database synced");
    // start server
    const PORT = 3200;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log("Database sync error", err));
