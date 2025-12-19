const { Schema, model, SchemaType } = require("mongoose");
const { Lid } = require("./lidSchema");

const studentsSchema = new Schema({
  first_name: { type: String, default: ""},
  last_name: { type: String, default: ""},
  phone_number: { type: String, default: ""},
  birtday: { type: String},
  gender: { type: String, enum: ["male", "female"], alias: "jinsi"},
  lid_id: { type: Schema.Types.ObjectId, ref: Lid }
});

const Students = model("Students", studentsSchema);
module.exports = { Students };