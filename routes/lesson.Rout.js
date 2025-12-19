const { Router } = require("express");
const lesson = Router();

const { postRegister,
     getLesson,
      getLessonById,
       deleteLesson,
       updateLesson,
       searchLesson
      } = require("../controllers/lesson.controller");

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    lessonValidationSchema,
    lessonUpdateValidationSchema,
} = require("../validation/lessonValidation");


/**
 * @swagger
 * tags: 
 *   name: Lesson
 *   description: Lessonlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /lesson/register:
 *   post:
 *     summary: Yangi Lessonni ro'yxatdan o'tkazish
 *     tags: [Lesson] 
 *     description: Yangi lessoni ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               lesson_theme:
 *                 type: string
 *                 description: Fanning nomi
 *               lesson_number:
 *                 type: string
 *                 description: Fanning soni
 *               lesson_date: 
 *                 type: string
 *                 description: Mavzuning sanasi
 *               group_id:
 *                 type: string
 *                 description: Guruhning ID si
 *     responses:
 *       '201':
 *         description: Lesson muvaffaqiyatli ro'yxatdan o'tkazildi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */ 
lesson.post("/register", validateSchema(lessonValidationSchema), postRegister);


/**
 * @swagger
 * /lesson/getLesson:
 *   get:
 *     summary: Barcha lessonlarni olish
 *     tags: [Lesson]
 *     description: Barcha lessonlar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Lessonlarning ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
lesson.get("/getLesson", getLesson);


/**
 * @swagger
 * /lesson/getLessonById/{id}:
 *   get:
 *     summary: Lessonni ID bo'yicha olish
 *     tags: [Lesson]
 *     description: Lessonni ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Lessonni olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Lesson muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Lesson topilmadi
 *       '500': 
 *         description: Ichki server xatosi
 */
lesson.get("/getLessonById/:id", getLessonById);


/**
 * @swagger
 * /lesson/deleteLesson/{id}:
 *   delete:
 *     summary: Delete a lesson by ID
 *     tags: [Lesson]
 *     description: Delete a lesson with the provided ID
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of lesson to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Lesson deleted succesfully
 *       '404':
 *         description: Lesson not found
 *       '500':
 *         description: Internal server error
 */
lesson.delete("/deleteLesson/:id", deleteLesson);


/**
 * @swagger
 * /lesson/updateLesson/{id}:
 *   put:
 *     summary: Lessonlarni yangilash
 *     tags: [Lesson]
 *     description: Lesson ma'lumotlarini yangilash (masalan, lesson_theme, lesson_number, lesson_date, group_id va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Lessonlarni olish uchun ID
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
 *               lesson_theme:
 *                 type: string
 *                 description: Fanning nomi
 *               lesson_number:
 *                 type: string
 *                 description: Fanning soni
 *               lesson_date: 
 *                 type: string
 *                 description: Mavzuning sanasi 
 *     responses:
 *       '200':        
 *         description: Lesson muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Lesson topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
lesson.put("/updateLesson/:id", validateSchema(lessonUpdateValidationSchema), updateLesson);


/**
 * @swagger
 * /lesson/searchLesson:
 *   get:
 *     summary: Lessonlarni qidirish
 *     tags: [Lesson]
 *     description: Lessonlarni qidirish (masalan, lesson_theme, lesson_number, lesson_date bo'yicha)
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv so'rovi orqali lessonni izlash
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Lesson topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
lesson.get("/searchLesson", searchLesson);

module.exports = { lesson };