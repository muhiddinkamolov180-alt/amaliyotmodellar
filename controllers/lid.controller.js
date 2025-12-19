const { Lid } = require("../Model/lidSchema");

const lidRegister = async (req, res) => {
  try {
    const {
        first_name,
        last_name,
        phone_number,
        test_date,
        trial_lesson_date,
        trial_lesson_time,
        stage_id,
        group_id,
        lid_status_id,
        reason_lid_id,
    } = req.body;
    const existingLid = await Lid.findOne({ first_name });
    if (existingLid) {
        return res.status(400).json({
            success: false,
            message: "Bu nom bilan ro'yxatdan o'tgan foydalanuvchi mavjud.",
        });
    }
    const newLid = new Lid({
        first_name,
        last_name,
        phone_number,
        test_date,
        trial_lesson_date,
        trial_lesson_time,
        stage_id,
        group_id,
        lid_status_id,
        reason_lid_id,
    });
    await newLid.save();
    res.status(201).json({
        success: true,
        message: "Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi.",
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
        success: false,
        message: "Server xatosi: Ro'yxatdan o'tish jarayonida xato yuz berdi.",
    });
    
  }
};


const getLid = async (req, res) => {
  try {
    const lid = await Lid.find({})
    .populate("stage_id")
    .populate("group_id")
    .populate("lid_status_id")
    .populate("reason_lid_id");

    res.json({
      success: true,
      message: "Barcha foydalanuvchini ro'yxati olingan.",
      innerData: lid,
    });
  } catch (error) {
    console.error("Error fetching group:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Darslarni olishda xato yuz berdi.",
    });
  }
};


const getLidById = async (req, res) => {
  try {
    const lidId = req.params.id;
    const lid = await Lid.findById(lidId)
    .populate("stage_id")
    .populate("group_id")
    .populate("lid_status_id")
    .populate("reason_lid_id");

    if (!lid) {
      return res.status(404).json({ message: "Lid not found" });
    }
    res.json({ message: "Lid found", lid });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteLid = async (req, res) => {
  try {
    const lidId = req.params.id;
    const deletedLid = await Lid.findByIdAndDelete(lidId)
    .populate("stage_id")
    .populate("group_id")
    .populate("lid_status_id")
    .populate("reason_lid_id");

    if (!deletedLid) {
      return res.status(404).json({ message: "Lid not found" });
    }
    res.json({
      message: "Lid deleted successfully",
      deletedLid,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateLid = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, phone_number } = req.body;

    const updatedLid = await Lid.findByIdAndUpdate(
      id,
      { first_name, last_name, phone_number },
      { new: true}
    )
    .populate("stage_id")
    .populate("group_id")
    .populate("lid_status_id")
    .populate("reason_lid_id");
    if (!updatedLid) {
      return res.status(404).json({
        success: false,
        message: "Lid not found",
      });
    }
    res.json({
      success: true,
      message: "Lid update succesfully!",
      lid: updatedLid,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


const searchLid = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query." });
    }

    const result = await Lid.find({
      $or: [
        { first_name: { $regex: query, $options: "i" } },
        { last_name: { $regex: query, $options: "i" } },
        { phone_number: { $regex: query, $options: "i" } },
        { test_date: { $regex: query, $options: "i" } },

      ],
    });

    if (result.length === 0) {
      return res.json({ message: "Bunday Lid topilmadi" });
    }

    res.json(result);
  } catch (error) {
    console.error("Error fetching lid:", error);
    res.status(500).json({ message: "Server error: Failed to fetch lid." });
  }
};
module.exports = { lidRegister, getLid, getLidById, deleteLid, updateLid, searchLid };