const { Payment } = require("../Model/paymentSchema");

const paymentRegister = async (req, res) => {
  try {
    const { 
      payment_last_date, 
      payment_date, 
      price, 
      is_paid, 
      total_attend, 
      students_id,
    } = req.body;
    const existingPayment = await Payment.findOne({ payment_date });
    if (existingPayment) {
      return res.status(400).json({
        success: false,
        message: "Bu sanada allaqachon ro'yxat qilingan.",
      });
    }
    const newPayment = new Payment({
      payment_last_date, 
      payment_date, 
      price, 
      is_paid, 
      total_attend, 
      students_id,
    });
    await newPayment.save();
    res.status(201).json({
      success: true,
      message: "To'lov hujjati ro'yhatdan o'tdi",
      data: newPayment,
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Ro'yxatdan olish jarayonida xato yuz berdi.",
    });
  }
};

const getPayment = async (req, res) => {
  try {
    const payment = await Payment.find({})
    .populate("students_id");
    res.json({
      success: true,
      message: "Barcha o'quvchilarni ro'yxati olingan.",
      innerData: payment,
    });
  } catch (error) {
    console.error("Error fetching payment:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: O'quvchilarni olishda xato yuz berdi.",
    });
  }
};


const getPaymentById = async (req, res) => {
  try {
    const paymentId = req.params.id;
    const payment = await Payment.findById(paymentId)
    .populate("students_id");
    if(!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    res.json({ message: "Payment found", payment});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error"});
  }
};


const deletePayment = async (req, res) => {
  try {
    const paymentId = req.params.id;
    const deletedPayment = await Payment.findByIdAndDelete(paymentId)
    .populate("students_id");
    if (!deletedPayment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json({
      message: "Payment deleted successfully",
      deletedPayment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updatePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { payment_last_date, payment_date, price, is_paid, total_attend, students_id, 

    } = req.body;

    const updatedPayment = await Payment.findByIdAndUpdate(
      id,
      { payment_last_date, payment_date, price, is_paid, total_attend, students_id, },
      { new: true}
    )
    .populate("students_id");
    if (!updatedPayment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }
    res.json({
      success: true,
      message: "Payment update succesfully!",
      payment: updatedPayment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

module.exports = { paymentRegister,
  getPayment,
  getPaymentById,
  deletePayment,
  updatePayment
 };