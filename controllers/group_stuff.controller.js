const { Group_Stuff } = require("../Model/group_stuff.Schema");

const group_stuffRegister = async (req, res) => {
  try {
    const {
      group_id,
      stuff_id,
    } = req.body;
    const newGroup_Stuff = new Group_Stuff({
      group_id,
      stuff_id,
    });
    await newGroup_Stuff.save();
    return res.status(201).json({
      success: true,
      message: "ID orqali ro'yxatdan o'tish muvaffaqiyatli yakunlandi.",
    });
  } catch (error) {
    console.error("Xato:", error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Ro'yxatdan o'tish jarayonida xatolik yuz berdi.",
    });
  }
};

const getGroup_Stuff = async (req, res) => {
  try {
    const group_stuff = await Group_Stuff.find({})
      .populate("group_id")
      .populate("stuff_id");
    res.json({
      success: true,
      message: "Barcha foydalanuvchilar IDsi olingan.",
      innerData: group_stuff,
    });
  } catch (error) {
    console.error("Error fetching group_stuff:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Foydalanuvchilarni ID sini olishda xato yuz berdi.",
    });
  }
};


const getGroup_StuffById = async (req, res) => {
  try {
    const group_stuffId = req.params.id;
    const group_stuff = await Group_Stuff.findById(group_stuffId)
      .populate("group_id")
      .populate("stuff_id");
    if (!group_stuff) {
      return res.status(400).json({ message: "Group_Stuff not found" });
    }
    res.json({ message: "Group_Stuff", group_stuff });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteGroup_Stuff = async (req, res) => {
  try {
    const group_stuffId = req.params.id;
    const deletedGroup_Stuff = await Group_Stuff.findByIdAndDelete(group_stuffId)
      .populate("group_id")
      .populate("stuff_id");
    if (!deletedGroup_Stuff) {
      return res.status(404).json({ message: "Group_Stuff not found" });
    }
    res.json({
      message: "Group_Stuff deleted succesfully",
      deletedGroup_Stuff,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
module.exports = { group_stuffRegister, getGroup_Stuff, getGroup_StuffById, deleteGroup_Stuff };