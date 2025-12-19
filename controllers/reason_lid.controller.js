const { Reason_Lid } = require("../Model/reason_lidSchema");

const reason_lidRegister = async (req, res) => {
    try {
      const {
        reason_lid,
      } = req.body;
        const newReason_Lid = new Reason_Lid({
            reason_lid,
        });
        await newReason_Lid.save();
        return res.status(201).json({
            success: true,
            message: "Ro'yxatdan o'tish movaffaqiyatli yakunlandi.",
        });
    } catch (error) {
        console.error("Xato:", error);
        return res.status(500).json({
            success: false,
            message: "Server xatosi: Ro'yxatdan o'tkazish jarayonida xato yuz berdi.",
        });
    }
};


const getReason_Lid = async (req, res) => {
  try {
    const reason_lid = await Reason_Lid.find({});
    res.json({
      success: true,
      message: "Barcha foydalanuvchi ro'yxati olingan.",
      innerData: reason_lid,
    });
  } catch (error) {
    console.error("Error fetching reason_lid:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Mijozni olishda xato yuz berdi.",
    });
  }
};


const getReason_LidById = async (req, res) => {
  try {
    const reason_lidId = req.params.id;
    const reason_lid = await Reason_Lid.findById(reason_lidId);
    if (!reason_lid) {
      return res.status(404).json({ message: "Reason_Lid not found" });
    }
    res.json({ message: "Reason_Lid found", reason_lid });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteReason_Lid = async (req, res) => {
  try {
    const reason_lidId = req.params.id;
    const deletedReason_Lid = await Reason_Lid.findByIdAndDelete(reason_lidId);

    if (!deletedReason_Lid) {
      return res.status(404).json({ message: "Reason_Lid not found" });
    }
    res.json({
      message: "Reason_Lid deleted successfully",
      deletedReason_Lid,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateReason_Lid = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason_lid } = req.body;

    const updatedReason_Lid = await Reason_Lid.findByIdAndUpdate(
      id,
      { reason_lid },
      { new: true }
    );

    if (!updatedReason_Lid) {
      return res.status(404).json({
        success: false,
        message: "Reason_Lid not found",
      });
    }

    res.json({
      success: true,
      message: "Reason_Lid updated successfully!",
      reason_lid: updatedReason_Lid,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
module.exports = { reason_lidRegister, getReason_Lid, getReason_LidById, deleteReason_Lid, updateReason_Lid };