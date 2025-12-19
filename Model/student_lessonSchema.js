const { Schema, model } = require("mongoose");
const { Students } = require("./studentsSchema");
const { Lesson } = require("./lesson.Schema");

const student_lessonSchema = new Schema({
    reason: { type: String, default: "" },
    is_there: { type: Boolean, default: true },
    be_paid: { type: Boolean, default: true },
    students_id: { type: Schema.Types.ObjectId, ref: Students },
    lesson_id: { type: Schema.Types.ObjectId, ref: Lesson },
});

const Students_Lesson = model("student_lesson", student_lessonSchema);
module.exports = { Students_Lesson };