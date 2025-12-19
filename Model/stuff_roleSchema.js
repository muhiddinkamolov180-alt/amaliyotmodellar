const { Schema, model } = require("mongoose");
const { Stuff } = require("./stuffSchema");
const { Role } = require("./roleSchema");

const stuff_roleSchema = new Schema({
    stuff_id: { type: Schema.Types.ObjectId, ref: Stuff},
    role_id: { type: Schema.Types.ObjectId, ref: Role},
});

const Stuff_Role = model("stuff_role", stuff_roleSchema);
module.exports = { Stuff_Role };