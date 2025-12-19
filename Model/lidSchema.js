const { Schema, model } = require("mongoose");
const { Stage } = require("./stageSchema");
const { Group } = require("./groupSchema");
const { Lid_Status } = require("./lid_statusSchema");
const { Reason_Lid } = require("./reason_lidSchema");

const LidSchema = new Schema({
  first_name: { type: String, default: ""},
  last_name: { type: String, default: ""},
  phone_number: { type: String, default: ""},
  test_date: { type: String, required: true },
  trial_lesson_date: { type: String, required: true },
  trial_lesson_time: { type: String, required: true },
  stage_id: { type: Schema.Types.ObjectId, ref: Stage },
  group_id: { type: Schema.Types.ObjectId, ref: Group },
  lid_status_id: { type: Schema.Types.ObjectId, ref: Lid_Status },
  reason_lid_id: { type: Schema.Types.ObjectId, ref: Reason_Lid },
});

const Lid = model("Lid", LidSchema);
module.exports = { Lid };
