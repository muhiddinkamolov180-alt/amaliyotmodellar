const { Schema, model } = require("mongoose");
const { Students } = require("./studentsSchema");

const paymentSchema = new Schema({
    payment_last_date: { type: String, required: true },
    payment_date: { type: String, required: true },
    price: { type: String, required: true },
    is_paid: { type: Boolean, default: true },
    total_attend: { type: String, required: true },
    students_id: { type: Schema.Types.ObjectId, ref: Students },
});

const Payment = model("payment", paymentSchema);
module.exports = { Payment }