const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    unique: true,
    required: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["admin", "medecin", "secretaire", "patient"],
    default: "patient"
  },
  specialite: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Specialite",
    default: null
  }
});

UserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});



module.exports = mongoose.model("User", UserSchema);
