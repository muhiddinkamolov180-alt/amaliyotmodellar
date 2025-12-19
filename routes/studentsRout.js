const { Router } = require("express");
const stood = Router();

const { studentsRegister,
    getStudents,
    getStudentsById,
    deleteStudents,
    updateStudents,
    searchStudents,
 } = require("../controllers/students.controller");

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    registerValidationSchema,
    updateStudentsValidationSchema,
} = require("../validation/studentsValidation");


/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Oquvchilarni boshqarish uchun Api endpointlari
 */

/**
 * @swagger
 * /stood/register:
 *   post:
 *     summary: Yangi Oquvchilarni ro'yxatdan o'tkazish
 *     tags: [Students]
 *     description: Yangi Oquvchilarni ro'yxatdan yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 description: Oquvchilarni ismi
 *               last_name: 
 *                 type: string
 *                 description: Oquvchilarni familiyasi
 *               phone_number:
 *                 type: string
 *                 description: Oquvchilarni telefon raqami
 *               birthday:
 *                 type: string
 *                 description: Oquvchilarni tug'ilgan kuni
 *               gender:
 *                 type: string
 *                 description: Oquvchilarni jinsi
 *               lid_id:
 *                 type: string
 *                 description: Oquvchilarni ID si
 *     responses:
 *       '201':
 *         description: Oquvchilarni muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500': 
 *         description: Ichki server xatosi
 */
stood.post("/register", validateSchema(registerValidationSchema), studentsRegister);


/**
 * @swagger
 * /stood/getStudents:
 *   get:
 *     summary: Barcha Oquvchilarni olish
 *     tags: [Students]
 *     description: Barcha Oquvchilarni ro'yxatini olish
 *     responses: 
 *       '200':
 *         description: Oquvchilarni ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
stood.get("/getStudents", getStudents);


/**
 * @swagger
 * /stood/getStudentsById/{id}:
 *   get:
 *     summary: Oquvchilarni ID bo'yicha olish
 *     tags: [Students]
 *     description: Oquvchilarni ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Oquvchilarni olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Oquvchilarni muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Oquvchilarni topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
stood.get("/getStudentsById/:id", getStudentsById);


/**
 * @swagger
 * /stood/deleteStudents/{id}:
 *   delete:
 *     summary: Oquvchilarni Barcha malumotlarini ID boyicha ochirish
 *     tags: [Students]
 *     description: Delete a students with the provided ID 
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of students to delete
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Students deleted succesfully
 *       '404':
 *         description: Students not found
 *       '500':
 *         description: Internal server error 
 */
stood.delete("/deleteStudents/:id", deleteStudents);


/**
 * @swagger
 * /stood/updateStudents/{id}:
 *   put:
 *     summery: Foydalanuvchilarni yangilash
 *     tags: [Students]
 *     description: Foydalanuvchi ma'lumotlarini yangilash (masalan, firstname, lastname, phone_number va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Foydalanuvchini olish uchun ID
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
 *               first_name: 
 *                 type: string
 *                 description: Yangi ism
 *               last_name:
 *                 type: string
 *                 description: Yangi familiya
 *               phone_number:
 *                 type: string
 *                 description: Foydalanuvchining telefon raqami
 *     responses:
 *       '200':        
 *         description: Foydalanuvchi muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Foydalanuvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
stood.put("/updateStudents/:id", validateSchema(updateStudentsValidationSchema), updateStudents);


/**
 * @swagger
 * /stood/searchStudents:
 *   get:
 *     summary: Foydalanuvchilarni qidirish
 *     tags: [Students]
 *     description: Foydalanuvchilarni qidirish (masalan, ism yoki logini bo'yisha)
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv so'rovi orqali foydalanuvchini izlash
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Foydalanuvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
stood.get("/searchStudents", searchStudents);
module.exports = { stood };