const { Stuff_Role } = require("../Model/stuff_roleSchema");

const stuff_roleRegister = async (req, res) => {
  try {
    const {
      stuff_id,
      role_id,
    } = req.body;
      const existingStuff_Role = await Stuff_Role.findOne({ stuff_id, });
        console.log(existingStuff_Role);
        if (existingStuff_Role) {
          return res.status(400).json({
            success: false,
            message: "Bu ID bilan ro'yxatdan o'tgan foydalanuvchi mavjud.",
      });
    } else {
      const newStuff_Role = new Stuff_Role({
        stuff_id,
        role_id,
      });
      await newStuff_Role.save();
      return res.status(201).json({
        success: true,
        message: "ID orqali ro'yxatdan o'tish muvaffaqiyatli yakunlandi.",
      });
    }
  } catch (error) {
        console.error("Xato:", error);
        return res.status(500).json({
            success: false,
            message: "Server xatosi: Ro'yxatdan o'tish jarayonida xatolik yuz berdi.",
        });
    }
};

const getStuff_Role = async(req, res) => {
  try {
    const stuff_role = await Stuff_Role.find({})
    .populate("stuff_id")
    .populate("role_id");
    res.json({
        success: true,
        message: "Barcha foydalanuvchilar IDsi olingan.",
        innerData: stuff_role,
    });
  } catch (error) {
    console.error("Error fetching stuff_role:", error);
    res.status(500).json({
        success: false,
        message: "Server xatosi: Foydalanuvchilarni ID sini olishda xato yuz berdi.",
    });    
  }
};


const getStuff_RoleById = async (req, res) => {
  try {
    const stuff_roleId = req.params.id;
    const stuff_role = await Stuff_Role.findById(stuff_roleId)
    .populate("stuff_id")
    .populate("role_id");
    if (!stuff_role) {
        return res.status(400).json({ message: "Stuff_Role not found"});
    }
    res.json({ message: "Suff_Role", stuff_role});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error"});
  }
};


const deleteStuff_Role = async (req, res) => {
    try {
        const stuff_roleId = req.params.id;
        const deletedStuff_Role  =await Stuff_Role.findByIdAndDelete(stuff_roleId)
        .populate("stuff_id")
        .populate("role_id");
        if (!deletedStuff_Role) {
            return res.status(404).json({ message: "Stuff_Role not found"});
        }
        res.json({
            message: "Stuff_Role deleted succesfully",
            deletedStuff_Role,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error"});
    }
};
module.exports = { stuff_roleRegister, getStuff_Role, getStuff_RoleById, deleteStuff_Role };