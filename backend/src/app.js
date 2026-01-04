require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const patientRoutes = require("./routes/patients.routes");
const appointmentRoutes = require("./routes/appointments.routes");
const consultationRoutes = require("./routes/consultations.routes");
const userRoutes = require("./routes/users.routes");
const specialiteRoutes = require("./routes/specialites.routes");
const factureRoutes = require("./routes/factures.routes");
const errorHandler = require("./middlewares/errorHandler");
const aiRoutes = require("./routes/ai.routes"); // ⬅️ AJOUT


const app = express();

app.use(cors());
app.use(express.json());

// Routes principales
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/consultations", consultationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/specialites", specialiteRoutes);
app.use("/api/factures", factureRoutes);
app.use("/api/ai", aiRoutes);


// Middleware global d'erreur (toujours après les routes)
app.use(errorHandler);

// Connexion MongoDB
mongoose.connect(process.env.MONGODB_URI)

  .then(() => console.log("✅ MongoDB connecté"))
  .catch((err) => console.error("❌ Erreur Mongo:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend médical sur le port ${PORT}`));
