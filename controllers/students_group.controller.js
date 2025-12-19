const { Students_Group } = require("../Model/students_groupSchema");

const students_groupRegister = async (req, res) => {
  try {
    const {
      students_id,
      group_id,
    } = req.body;
      const existingStudents_Group = await Students_Group.findOne({ students_id });
        console.log(existingStudents_Group);
        if (existingStudents_Group) {
          return res.status(400).json({
            success: false,
            message: "Talabalar ID si guruhda allaqachon mavjud.",
      });
    } else {
      const newStudents_Group = new Students_Group({
        students_id,
        group_id,
      });
      await newStudents_Group.save();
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


const getStudents_Group = async(req, res) => {
  try {
    const students_group = await Students_Group.find({})
    .populate("students_id")
    .populate("group_id");
    res.json({
        success: true,
        message: "Barcha foydalanuvchilar IDsi olingan.",
        innerData: students_group,
    });
  } catch (error) {
    console.error("Error fetching stuff_role:", error);
    res.status(500).json({
        success: false,
        message: "Server xatosi: Foydalanuvchilarni ID sini olishda xato yuz berdi.",
    });    
  }
};


const getStudents_GroupById = async (req, res) => {
  try {
    const students_groupId = req.params.id;
    const student_group = await Students_Group.findById(students_groupId)
    .populate("students_id")
    .populate("group_id");
    if (!student_group) {
        return res.status(400).json({ message: "Students_Group not found"});
    }
    res.json({ message: "Students_Group", student_group});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error"});
  }
};


const deleteStudents_Group = async (req, res) => {
    try {
        const students_groupId = req.params.id;
        const deletedStudents_Group  =await Students_Group.findByIdAndDelete(students_groupId)
        .populate("students_id")
        .populate("group_id");
        if (!deletedStudents_Group) {
            return res.status(404).json({ message: "Students_Group not found"});
        }
        res.json({
            message: "Students_Group deleted succesfully",
            deletedStudents_Group,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error"});
    }
};

module.exports = { students_groupRegister,
  getStudents_Group,
  getStudents_GroupById,
  deleteStudents_Group
 };