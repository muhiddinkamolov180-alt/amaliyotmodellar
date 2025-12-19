const { Lid_Status } = require("../Model/lid_statusSchema");

const lid_statusRegister = async (req, res) => {
    try{
        const {
            status,
        } = req.body;
        const newLid_Status = new Lid_Status({
            status,
        });
        await newLid_Status.save();
        return res.status(201).json({
            success: true,
            message: "Ro'yxatdan o'tish muvaffaqiyatli yakunlandi.",
        });
    } catch (error) {
    console.error("Xato:", error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Ro'yxatdan o'tish jarayonida xato yuz berdi.",
    });
  }
};


const getLid_Status = async (req, res) => {
    try {
        const lid_status = await Lid_Status.find({});
        res.json({
            success: true,
            message: "Foydalanuvchining ro'yxati olingan.",
            innerData: lid_status,
        });
    } catch (error) {
        console.error("Error fetching lid_status:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi: Statusni olishda xato yuz berdi."
        })
    }
};


const getLid_StatusById = async (req, res) => {
  try {
    const lid_statusId = req.params.id;
    const lid_status = await Lid_Status.findById(lid_statusId);
    if (!lid_status) {
      return res.status(404).json({ message: "Lid_status not found" });
    }
    res.json({ message: "Lid_Status found", lid_status });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteLid_Status = async (req, res) => {
  try {
    const lid_statusId = req.params.id;
    const deletedLid_Status = await Lid_Status.findByIdAndDelete(lid_statusId);

    if (!deletedLid_Status) {
      return res.status(404).json({ message: "Lid_Status not found" });
    }

    res.json({
      message: "Lid_Status deleted succesfully",
      deletedLid_Status,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateLid_Status = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedLid_Status = await Lid_Status.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!updatedLid_Status) {
      return res.status(404).json({
        success: false,
        message: "Lid_Status not found",
      });
    }
    res.json({
      success: true,
      message: "Lid_Status update succesfully!",
      lid_status: updatedLid_Status,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};




module.exports = {lid_statusRegister, getLid_Status, getLid_StatusById, deleteLid_Status, updateLid_Status};