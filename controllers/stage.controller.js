const { Stage } = require("../Model/stageSchema");

const stageRegister = async (req, res) => {
    try {
      const {
        name,
      } = req.body;
      const existingStage = await Stage.findOne({ name });
      console.log(existingStage);
      if (existingStage) {
        return res.status(400).json({
            success: false,
            message: "Bu nom bilan ro'yxatdan o'tgan foydalanuvchi mavjud.",
        });
      } else {
        const newStage = new Stage({
            name,
        });
        await newStage.save();
        return res.status(201).json({
            success: true,
            message: "Ro'yxatdan 'otish movaffaqiyatli yakunlandi.",
        });
      }
    } catch (error) {
        console.error("Xato:", error);
        return res.status(500).json({
            succes: false,
            message: "Server xatosi: Ro'yxatdan o'tish jarayonida xato yuz berdi.",
        });
    }
};


const getStage = async (req, res) => {
  try {
    const stage = await Stage.find({});
    res.json({
      success: true,
      message: "Barcha foydalanuvchilar ro'yxati olingan.",
      innerData: stage,
    });
  } catch (error) {
    console.error("Error fetching stage:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Foydalanuvchilarni olishda xato yuz berdi.",
    });
  }
};


const getStageById = async (req, res) => {
  try {
    const stageId = req.params.id;
    const stage = await Stage.findById(stageId);
    if (!stage) {
      return res.status(404).json({ message: "Stage not found" });
    }
    res.json({ message: "Stage found", stage });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteStage = async (req, res) => {
  try {
    const stageId = req.params.id;
    const deletedStage = await Stage.findByIdAndDelete(stageId);

    if (!deletedStage) {
      return res.status(404).json({ message: "Stage not found" });
    }
    res.json({
      message: "Stage deleted successfully",
      deletedStage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateStage = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedStage = await Stage.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    if (!updatedStage) {
      return res.status(404).json({
        success: false,
        message: "Stage not found",
      });
    }

    res.json({
      success: true,
      message: "Stage updated successfully!",
      stage: updatedStage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


const searchStage = async ( req, res ) => {
  try {
     const { query } = req.query;

     if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query."});
     }

     const result = await Stage.find({
      $or: [
        { name: {$regex: query, $options: "i"} },
      ],
     });
     
     if(result.length === 0){
      return res.json({ message: "Bunday foydalanuvchi topilmadi"});
     }

     res.json(result);
  } catch (error){
    console.error("Error fetching stage:", error);
    res.status(500).json({ message: "Server error: Failed to fetch stage."});
    
  }
};
module.exports = { stageRegister, getStage, getStageById, deleteStage, updateStage, searchStage };