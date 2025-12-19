const { Router } = require("express");
const stuson = Router();

const { student_lessonRegister,
    getStudent_Lesson,
    getStudents_LessonById,
    deleteStudents_Lesson,
    updateStudents_Lesson,
 } = require("../controllers/student_lesson.controller");
 
const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    registerValidationSchema,
    updateStudent_LessonValidationSchema,
} = require("../validation/student_lessonValidation");


/**
 * @swagger
 * tags:
 *   name: Students_Lesson
 *   description: O'quvchilarni bor yoki yoqligi uchun Api endpointlari
 */

/**
 * @swagger
 * /stuson/register:
 *   post:
 *     summary: Yangi o'quvchini ro'yxatdan o'tkazish
 *     tags: [Students_Lesson]
 *     description: Yangi o'quvchini ro'yxatdan yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *                 description: O'quvchining sababli yoki sababsizligi
 *               is_there: 
 *                 type: boolean
 *                 description: O'quvchi shu yerdami yo'qmi (true/false)
 *               be_paid:
 *                 type: boolean
 *                 description: O'quvchi to'lov qilganmi yo'qmi (true/false)
 *               students_id:
 *                 type: string
 *                 description: Oquvchilarning ID si
 *               lesson_id:
 *                 type: string
 *                 description: Mavzularning ID si
 *     responses:
 *       '201':
 *         description: O'quvchi muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500': 
 *         description: Ichki server xatosi
 */
stuson.post("/register", validateSchema(registerValidationSchema), student_lessonRegister);


/**
 * @swagger
 * /stuson/getStudent_Lesson:
 *   get:
 *     summary: Barcha o'quvchilarni olish
 *     tags: [Students_Lesson]
 *     description: Barcha o'quvchilar ro'yxatini olish
 *     responses: 
 *       '200':
 *         description: O'quvchilar ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
stuson.get("/getStudent_Lesson", getStudent_Lesson);


/**
 * @swagger
 * /stuson/getStudents_LessonById/{id}:
 *   get:
 *     summary: O'quvchilarni ID bo'yicha olish
 *     tags: [Students_Lesson]
 *     description: O'quvchilarni ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'quvchilarni olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Foydalanuvchi muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Foydalanuvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
stuson.get("/getStudents_LessonById/:id", getStudents_LessonById);


/**
 * @swagger
 * /stuson/deleteStudents_Lesson/{id}:
 *   delete:
 *     summary: Delete a students_lesson by ID
 *     tags: [Students_Lesson]
 *     description: Delete a students_lesson with the provided ID 
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of students_lesson to delete
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Students_lesson deleted succesfully
 *       '404':
 *         description: Students_lesson not found
 *       '500':
 *         description: Internal server error 
 */
stuson.delete("/deleteStudents_Lesson/:id", deleteStudents_Lesson);


/**
 * @swagger
 * /stuson/updateStudents_Lesson/{id}:
 *   put:
 *     summery: O'quvchilarni bor yo'qligini yangilash
 *     tags: [Students_Lesson]
 *     description: O'quvchilar ma'lumotlarini yangilash (masalan, reason, is_there, be_paid, students_id, lesson_id va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'quvchilarni olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content: 
 *         application/json:
 *           schema: 
 *             type: object
 *             properties:
 *               reason: 
 *                 type: string
 *                 description: O'quvchilarni sababli yoki sababsizligi
 *               is_there:
 *                 type: boolean
 *                 description: O'quvchilar bor yoki yo'q (true/false)
 *               be_paid:
 *                 type: boolean
 *                 description: To'langan yoki to'lanmagan (true/false)
 *               students_id:
 *                 type: string
 *                 description: O'quvchilarning ID si
 *               lesson_id:
 *                 type: string
 *                 description: Mavzularning ID si
 *     responses:
 *       '200':        
 *         description: O'quvchilar muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: O'quvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
stuson.put("/updateStudents_Lesson/:id", validateSchema(updateStudent_LessonValidationSchema), updateStudents_Lesson);

module.exports = { stuson };