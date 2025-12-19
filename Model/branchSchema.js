const { Schema, model } = require("mongoose");

const branchSchema = new Schema({
    name: { type: String, default: ""},
    address: {type: String, default: ""},
    call_number: { type: String, default: ""},
});
const Branch = model("branch", branchSchema);
module.exports = { Branch };