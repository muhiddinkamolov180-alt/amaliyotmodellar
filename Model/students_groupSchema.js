const { Schema, model } = require("mongoose");
const { Students } = require("./studentsSchema");
const { Group } = require("./groupSchema");

const student_groupSchema = new Schema({
    students_id: { type: Schema.Types.ObjectId, ref: Students },
    group_id: { type: Schema.Types.ObjectId, ref: Group },
});
 const Students_Group = model("Students_Group", student_groupSchema);
 module.exports = { Students_Group };