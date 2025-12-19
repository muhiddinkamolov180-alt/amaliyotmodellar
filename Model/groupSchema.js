const { Schema, model } = require("mongoose");
const { Branch } = require("./branchSchema");
const { Stage } = require("./stageSchema");

const groupSchema = new Schema({
  group_name: { type: String, required: true},
  lesson_start_time: { type: String, required: true},
  lesson_continuous: { type: String, required: true },
  lesson_week_day: { type: String, enum: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"], required: true },
  room_number: { type: String, required: true},
  room_floor: { type: String, required: true }, 
  lessons_quant: { type: String, required: true }, 
  is_active: { type: Boolean, default: true },
  stage_id: { type: Schema.Types.ObjectId, ref: Stage},
  branch_id: { type: Schema.Types.ObjectId, ref: Branch},
});

const Group = model("Group", groupSchema);
module.exports = { Group }
