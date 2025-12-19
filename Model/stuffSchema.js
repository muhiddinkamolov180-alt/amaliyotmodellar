const { Schema, model } = require("mongoose");

const stuffSchema = new Schema({
  firstname: { type: String, default: ""},
  lastname: { type: String, default: "" },
  phone_number: { type: String, default: ""}, 
  login: { type: String, required: true, unique: true, trim: true }, 
  parol: { type: String, required: true},
  is_active: { type: Boolean, default: true },
});

const Stuff = model("Stuff", stuffSchema);
module.exports = { Stuff };
