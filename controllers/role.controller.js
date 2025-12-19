const { Role } = require("../Model/roleSchema");

const roleRegister = async (req, res) => {
    try{
        const {
            name,
        } = req.body;
        const existingRole = await Role.findOne({ name });
        console.log(existingRole);
        if (existingRole) {
          return res.status(400).json({
            success: false,
            message: "Bu nom bilan ro'yxatdan o'tgan foydalanuvchi mavjud.",
      });
    } else {
        const newRole = new Role({
            name
        });
        await newRole.save();
        return res.status(201).json({
            success: true,
            message: "Ro'yxatdan o'tish muvaffaqiyatli yakunlandi.",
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


const getRole = async (req, res) => {
    try {
        const role = await Role.find({});
        res.json({
            success: true,
            message: "Foydalanuvchining ro'yxati olingan.",
            innerData: role,
        });
    } catch (error) {
        console.error("Error fetching role:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi: Foydalanuvchini"
        })
    }
};


const getRoleById = async (req, res) => {
  try {
    const roleId = req.params.id;
    const role = await Role.findById(roleId);
    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }
    res.json({ message: "Role found", role });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deletedRole = async (req, res) => {
  try {
    const roleId = req.params.id;
    const deletedRole = await Role.findByIdAndDelete(roleId);

    if (!deletedRole) {
      return res.status(404).json({ message: "Role not found" });
    }

    res.json({
      message: "Role deleted succesfully",
      deletedRole,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedRole = await Role.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );
    if (!updatedRole) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }
    res.json({
      success: true,
      message: "Role update succesfully!",
      role: updatedRole,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};



const searchRole = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query." });
    }

    const result = await Role.find({
      $or: [
        { name: { $regex: query, $options: "i" } },

      ],
    });

    if (result.length === 0) {
      return res.json({ message: "Bunday foydalanuvchi topilmadi" });
    }

    res.json(result);
  } catch (error) {
    console.error("Error fetching role:", error);
    res.status(500).json({ message: "Server error: Failed to fetch role." });
  }
};
module.exports = {roleRegister, getRole, getRoleById, deletedRole, updateRole, searchRole};