const { Lesson } = require("../Model/lesson.Schema");

const postRegister = async (req, res) => {
  try {
    const {
      lesson_theme,
      lesson_number,
      lesson_date,
      group_id,

    } = req.body;
    const existingLesson = await Lesson.findOne({ lesson_theme });
    console.log(existingLesson);
    if (existingLesson) {
      return res.status(400).json({
        success: false,
        message: "Bu nom bilan ro'yxatdan o'tgan mavzu mavjud.",
      });
    } else {
      const newLesson = new Lesson({
      lesson_theme,
      lesson_number,
      lesson_date,
      group_id,
    });
    await newLesson.save();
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


const getLesson = async (req, res) => {
  try {
    const lesson = await Lesson.find({})
    .populate("group_id");

    res.json({
      success: true,
      message: "Barcha dars ro'yxati olingan.",
      innerData: lesson,
    });
  } catch (error) {
    console.error("Error fetching group:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Darslarni olishda xato yuz berdi.",
    });
  }
};


const getLessonById = async (req, res) => {
  try {
    const lessonId = req.params.id;
    const lesson = await Lesson.findById(lessonId)
    .populate("group_id");
    if (!lesson) {
      return res.status(404).json({ message: "Lesson not found" });
    }
    res.json({ message: "Lesson found", lesson });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteLesson = async (req, res) => {
  try {
    const lessonId = req.params.id;
    const deletedLesson = await Lesson.findByIdAndDelete(lessonId)
    .populate("group_id");

    if (!deletedLesson) {
      return res.status(404).json({ message: "Lesson not found" });
    }
    res.json({
      message: "Lesson deleted successfully",
      deletedLesson,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const { lesson_theme, lesson_number, lesson_date, group_id } = req.body;

    const updatedLesson = await Lesson.findByIdAndUpdate(
      id,
      { lesson_theme, lesson_number, lesson_date, group_id },
      { new: true}
    )
    .populate("group_id");
    if (!updatedLesson) {
      return res.status(404).json({
        success: false,
        message: "Lesson not found",
      });
    }
    res.json({
      success: true,
      message: "Lesson update succesfully!",
      lid: updatedLesson,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


const searchLesson = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query." });
    }

    const result = await Lesson.find({
      $or: [
        { lesson_theme: { $regex: query, $options: "i" } },

      ],
    });

    if (result.length === 0) {
      return res.json({ message: "Bunday Lesson topilmadi" });
    }

    res.json(result);
  } catch (error) {
    console.error("Error fetching lesson:", error);
    res.status(500).json({ message: "Server error: Failed to fetch lesson." });
  }
};

module.exports = { postRegister, getLesson, getLessonById, deleteLesson, updateLesson, searchLesson };