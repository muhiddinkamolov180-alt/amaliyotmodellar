const { Students_Lesson } = require("../Model/student_lessonSchema");

const student_lessonRegister = async (req, res) => {
  try {
    const {
      reason,
      is_there,
      be_paid,
      students_id,
      lesson_id,
    } = req.body;
    const newStudent_Lesson = new Students_Lesson({
      reason,
      is_there,
      be_paid,
      students_id,
      lesson_id,
    });
    await newStudent_Lesson.save();
    return res.status(201).json({
        success: true,
        message: "Ro'yxatdan o'tkazish muvaffaqiyatli yakunlandi.",
    });
  } catch (error) {
    console.error("Xato:", error);
    return res.status(500).json({
        success: false,
        message: "Server xatosi: Ro'yxatdan o'tkazish jarayonida xato yuz berdi."
    });
  }
};


const getStudent_Lesson = async (req, res) => {
  try{
    const students_lesson = await Students_Lesson.find({})
    .populate("students_id")
    .populate("lesson_id");
    res.json({
        success: true,
        message: "O'quvchining ro'yxati olingan.",
        innerData: students_lesson,
    });
  } catch (error) {
    console.error("Error fetching students_lesson:", error);
    res.status(500).json({
        success: false,
        message: "Server xatosi: O'quvchini olishda xato yuz berdi."
    });
  }
};


const getStudents_LessonById = async (req, res) => {
  try {
    const students_lessonId = req.params.id;
    const student_lesson = await Students_Lesson.findById(students_lessonId)
    .populate("students_id")
    .populate("lesson_id");
    if (!student_lesson) {
      return res.status(404).json({ message: "Students_Lesson not found" });
    }
    res.json({ message: "Students_Lesson found", student_lesson });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteStudents_Lesson = async (req, res) => {
  try {
    const students_lessonId = req.params.id;
    const deletedStudents_Lesson = await Students_Lesson.findByIdAndDelete(students_lessonId)
    .populate("students_id")
    .populate("lesson_id")

    if (!deletedStudents_Lesson) {
      return res.status(404).json({ message: "Students_Lesson not found" });
    }

    res.json({
      message: "Students_Lesson deleted succesfully",
      deletedStudents_Lesson,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateStudents_Lesson = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason, is_there, be_paid, students_id, lesson_id, } = req.body;

    const updatedStudents_Lesson = await Students_Lesson.findByIdAndUpdate(
      id,
      { reason, is_there, be_paid, students_id, lesson_id, },
      { new: true }
    )
    .populate("students_id")
    .populate("lesson_id");
    if (!updatedStudents_Lesson) {
      return res.status(404).json({
        success: false,
        message: "Students_Lesson not found",
      });
    }
    res.json({
      success: true,
      message: "Students_Lesson update succesfully!",
      student_lesson: updatedStudents_Lesson,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
module.exports = { student_lessonRegister,
   getStudent_Lesson,
    getStudents_LessonById,
    deleteStudents_Lesson,
    updateStudents_Lesson
  };