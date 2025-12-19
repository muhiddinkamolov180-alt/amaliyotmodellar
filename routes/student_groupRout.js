const { Router } = require("express");
const stoup = Router();

const { students_groupRegister,
    getStudents_Group,
    getStudents_GroupById,
    deleteStudents_Group,
 } = require("../controllers/students_group.controller");

 const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    registerValidationSchema,
} = require("../validation/student_groupValidation");

/**
 * @swagger
 * tags:
 *   name: Students_Group
 *   description: Student ID larini endpointlari
 */

/**
 * @swagger
 * /stoup/register:
 *   post:
 *     summary: Yangi Student ID sini ro'yxatdan o'tkazish
 *     tags: [Students_Group]
 *     description: Yangi Student ID ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content: 
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               students_id:
 *                 type: string
 *                 description: Oquvchilarning ID si
 *               group_id:
 *                 type: string
 *                 description: Guruhlarning ID si
 *     responses:
 *       '200':
 *         description: Studentni ID si muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500': 
 *         description: Ichki server xatosi 
 */
stoup.post("/register", validateSchema(registerValidationSchema), students_groupRegister);


/**
 * @swagger
 * /stoup/getStudents_Group:
 *   get:
 *     summary: Barcha Students ID sini olish
 *     tags: [Students_Group]
 *     description: Barcha o'Students ID sini olish
 *     responses:
 *       '200':
 *         description: Students ID si muvaffaqiyatli olindi
 *       '500':
 *         description: Ichki server xatosi
 */
stoup.get("/getStudents_Group", getStudents_Group);


/**
 * @swagger
 * /stoup/getStudents_GroupById/{id}:
 *   get:
 *     summary: Students ID si bo'yicha olish
 *     tags: [Students_Group]
 *     description: Students ID si bo'yicha olish
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: Students olish uchun ID 
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Students ID si muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Students ID si topilmadi
 *       '500':
 *          description: Ichki server xatosi 
 */
stoup.get("/getStudents_GroupById/:id", getStudents_GroupById);


/**
 * @swagger
 * /stoup/deleteStudents_Group/{id}:
 *   delete:
 *     summary: Student malumotlarini ID boyicha ochirish
 *     tags: [Students_Group]
 *     description: Delete a students_group with the provided ID 
 *     parameters:
 *       - in: path
 *         name: id
 *         description: ID of students_group to delete
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Students_Group delete successfully
 *       '404':
 *         description: Students_Group not found
 *       '500':
 *         description: Internal server error
 */
stoup.delete("/deleteStudents_Group/:id", deleteStudents_Group);

module.exports = { stoup }