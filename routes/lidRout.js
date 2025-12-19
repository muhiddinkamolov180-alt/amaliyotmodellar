const { Router } = require("express");
const lid = Router();

const { lidRegister,
    getLid,
    getLidById,
    deleteLid,
    updateLid,
    searchLid,
 } = require("../controllers/lid.controller");

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    registerValidationSchema,
    updateLidValidationSchema,
} = require("../validation/lidValidation");



/**
 * @swagger
 * tags:
 *   name: Lid
 *   description: Yangi mahsulotlarni malumotini boshqarish uchun Api endpointlari
 */

/**
 * @swagger
 * /lid/register:
 *   post:
 *     summary: Yangi mahsulotlarni malumotini ro'yxatdan o'tkazish
 *     tags: [Lid]
 *     description: Yangi mahsulotlarni malumotini ro'yxatdan yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 description: mahsulotlarni malumotini ismi
 *               last_name: 
 *                 type: string
 *                 description: mahsulotlarni malumotini familiyasi
 *               phone_number:
 *                 type: string
 *                 description: mahsulotlarni malumotini telefon raqami
 *               test_date:
 *                 type: string
 *                 description: mahsulotlarni malumotini test siniv darsiga yoziladigan sana
 *               trial_lesson_date:
 *                 type: string
 *                 description: mahsulotlarni malumotini sinov bepul darsiga keladigan sana.
 *               trial_lesson_time:
 *                 type: string
 *                 description: Sinov darsining boshlanish vaqti
 *               stage_id:
 *                 type: string
 *                 description: mahsulotlarni malumotini ID si
 *               group_id:
 *                 type: string
 *                 description: Giruhning ID si
 *               lid_status_id:
 *                 type: string
 *                 description: Faol/Nofaollikning ID si
 *               reason_lid_id:
 *                 type: string
 *                 description: mahsulotlarni malumotini ID si
 *     responses:
 *       '201':
 *         description: mahsulotlarni malumotini muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500': 
 *         description: Ichki server xatosi
 */
lid.post("/register", validateSchema(registerValidationSchema), lidRegister);


/**
 * @swagger
 * /lid/getLid:
 *   get:
 *     summary: Barcha mahsulotlarni malumotini olish
 *     tags: [Lid]
 *     description: Barcha mahsulotlarni malumotini ro'yxatini olish
 *     responses: 
 *       '200':
 *         description: mahsulotlarni malumotini ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
lid.get("/getLid", getLid);


/**
 * @swagger
 * /lid/getLidById/{id}:
 *   get:
 *     summary: mahsulotlarni malumotini ID bo'yicha olish
 *     tags: [Lid]
 *     description: mahsulotlarni malumotini ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: mahsulotlarni malumotini olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: mahsulotlarni malumotini muvaffaqiyatli qaytarildi
 *       '400':
 *         description: mahsulotlarni malumotini topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
lid.get("/getLidById/:id", getLidById);


/**
 * @swagger
 * /lid/deleteLid/{id}:
 *   delete:
 *     summary: mahsulotlarni malumotini ID boyicha ochirish
 *     tags: [Lid]
 *     description: mahsulotlarni malumotini ID boyicha ochirish 
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of lid to delete
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Lid deleted succesfully
 *       '404':
 *         description: Lid not found
 *       '500':
 *         description: Internal server error 
 */
lid.delete("/deleteLid/:id", deleteLid);


/**
 * @swagger
 * /lid/updateLid/{id}:
 *   put:
 *     summary: mahsulotlarni malumotini yangilash
 *     tags: [Lid]
 *     description: mahsulotlarni malumotini ma'lumotlarini yangilash (masalan, firstname, lastname, phone_number va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: mahsulotlarni malumotini olish uchun ID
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
 *                 description: mahsulotlarni malumotini telefon raqami
 *     responses:
 *       '200':        
 *         description: mahsulotlarni malumotini muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: mahsulotlarni malumotini topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
lid.put("/updateLid/:id", validateSchema(updateLidValidationSchema), updateLid);


/**
 * @swagger
 * /lid/searchLid:
 *   get:
 *     summary: mahsulotlarni malumotini qidirish
 *     tags: [Lid]
 *     description: mahsulotlarni malumotini qidirish (masalan, ismi yoki familiyasi bo'yisha)
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv so'rovi orqali mahsulotlarni malumoti topilmadi izlash
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari muvaffaqiyatli qaytarildi
 *       '404':
 *         description: mahsulotlarni malumoti topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
lid.get("/searchLid", searchLid);
module.exports = { lid };