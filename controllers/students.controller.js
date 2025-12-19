const { Students } = require("../Model/studentsSchema");

const studentsRegister = async (req, res) => {
  try {
    const { 
      first_name, 
      last_name, 
      phone_number, 
      birthday, 
      gender, 
      lid_id, 
    } = req.body;
    const existingStudents = await Students.findOne({ first_name });
    if (existingStudents) {
      return res.status(400).json({
        success: false,
        message: "Bu nom bilan foydalanuvchi allaqachon mavjud.",
      });
    }
    const newStudents = new Students({
      first_name, 
      last_name, 
      phone_number, 
      birthday, 
      gender, 
      lid_id, 
    });
    await newStudents.save();
    res.status(201).json({
      success: true,
      message: "Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi.",
      data: newStudents,
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Ro'yxatdan o'tish jarayonida xato yuz berdi.",
    });
  }
};


const getStudents = async (req, res) => {
  try {
    const students = await Students.find({})
    .populate("lid_id");
    res.json({
      success: true,
      message: "Barcha foydalanuvchilar ro'yxati olingan.",
      innerData: students,
    });
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Foydalanuvchilarni olishda xato yuz berdi.",
    });
  }
};


const getStudentsById = async (req, res) => {
  try {
    const studentsId = req.params.id;
    const students = await Students.findById(studentsId)
    .populate("lid_id");
    if(!students) {
      return res.status(404).json({ message: "Students not found" });
    }
    res.json({ message: "Students found", students});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error"});
  }
};


const deleteStudents = async (req, res) => {
  try {
    const studentsId = req.params.id;
    const deletedStudents = await Students.findByIdAndDelete(studentsId)
    .populate("lid_id");
    if (!deletedStudents) {
      return res.status(404).json({ message: "Students not found" });
    }

    res.json({
      message: "Students deleted successfully",
      deletedStudents,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateStudents = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, phone_number } = req.body;

    const updatedStudents = await Students.findByIdAndUpdate(
      id,
      { first_name, last_name, phone_number },
      { new: true}
    )
    .populate("lid_id");
    if (!updatedStudents) {
      return res.status(404).json({
        success: false,
        message: "Students not found",
      });
    }
    res.json({
      success: true,
      message: "Students update succesfully!",
      students: updatedStudents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}


const searchStudents = async ( req, res ) => {
  try {
     const { query } = req.query;

     if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query."});
     }

     const result = await Students.find({
      $or: [
        { first_name: {$regex: query, $options: "i"} },
        { last_name: {$regex: query, $options: "i"} },
        { phone_number: {$regex: query, $options: "i"} },
        
      ],
     });
     
     if(result.length === 0){
      return res.json({ message: "Bunday foydalanuvchi topilmadi"});
     }

     res.json(result);
  } catch (error){
    console.error("Error fetching students:", error);
    res.status(500).json({ message: "Server error: Failed to fetch students."});
  }
};

module.exports = {
    studentsRegister,
    getStudents,
    getStudentsById,
    deleteStudents,
    updateStudents,
    searchStudents
};