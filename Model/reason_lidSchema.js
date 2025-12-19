const { Schema, model } = require("mongoose");

const reason_lidSchema = new Schema({
    reason_lid: { type: String, default: ""},
});
const Reason_Lid = model("Reason_lid", reason_lidSchema);
module.exports = { Reason_Lid };