const { Group } = require("../Model/groupSchema");

const postRegister = async (req, res) => {
  try {
    const {
      group_name,
      lesson_start_time,
      lesson_continuous,
      lesson_week_day,
      room_number,
      room_floor,
      lessons_quant,
      is_acrive,
      stage_id,
      branch_id,

    } = req.body;
    const existingGroup = await Group.findOne({ group_name });
    console.log(existingGroup);
    if (existingGroup) {
      return res.status(400).json({
        success: false,
        message: "Bu nom bilan ro'yxatdan o'tgan guruh mavjud.",
      });
    } else {
      const newGroup = new Group({
      group_name,
      lesson_start_time,
      lesson_continuous,
      lesson_week_day,
      room_number,
      room_floor,
      lessons_quant,
      is_acrive,
      stage_id,
      branch_id,
    });
    await newGroup.save();
    return res.status(201).json({
      success: true,
      message: "Ro'yxatdan 'otish movaffaqiyatli yakunlandi.",
      });
    }
  } catch (error) {
    console.error("Xato:", error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Ro'yxatdan o'tish jarayonida xato yuz berdi.",
    });
  }
};


const getGroup = async (req, res) => {
  try {
    const group = await Group.find({})
    .populate("stage_id")
    .populate("branch_id");
    res.json({
      success: true,
      message: "Barcha Guruhlar ro'yxati olingan.",
      innerData: group,
    });
  } catch (error) {
    console.error("Error fetching group:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Guruhlarni olishda xato yuz berdi.",
    });
  }
};


const getGroupById = async (req, res) => {
  try {
    const groupId = req.params.id;
    const group = await Group.findById(groupId)
    .populate("stage_id")
    .populate("branch_id");
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    res.json({ message: "Group found", group });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteGroup = async (req, res) => {
  try {
    const groupId = req.params.id;
    const deletedGroup = await Group.findByIdAndDelete(groupId)
    .populate("stage_id")
    .populate("branch_id");

    if (!deletedGroup) {
      return res.status(404).json({ message: "Group not found" });
    }
    res.json({
      message: "Group deleted successfully",
      deletedGroup,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateGroup = async (req, res) => {
  try {
    const { id } = req.params;
    const { group_name, lesson_start_time, lesson_continuous, lesson_week_day } = req.body;

    const updatedGroup = await Group.findByIdAndUpdate(
      id,
      { group_name, lesson_start_time, lesson_continuous, lesson_week_day },
      { new: true}
    )
    .populate("stage_id")
    .populate("branch_id");
    if (!updatedGroup) {
      return res.status(404).json({
        success: false,
        message: "Group not found",
      });
    }
    res.json({
      success: true,
      message: "Group update succesfully!",
      group: updatedGroup,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


const searchGroup = async ( req, res ) => {
  try {
     const { query } = req.query;

     if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query."});
     }

     const result = await Group.find({
      $or: [
        { group_name: {$regex: query, $options: "i"} },
        { lesson_start_time: {$regex: query, $options: "i"} },
        { lesson_week_day: {$regex: query, $options: "i"} },
      ],
     });
     
     if(result.length === 0){
      return res.json({ message: "Bunday Guruh topilmadi"});
     }

     res.json(result);
  } catch (error){
    console.error("Error fetching group:", error);
    res.status(500).json({ message: "Server error: Failed to fetch group."});
    
  }
};
module.exports = { postRegister, getGroup, getGroupById, deleteGroup, updateGroup, searchGroup };