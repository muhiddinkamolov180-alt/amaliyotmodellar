const { Router } = require("express");
const stuff = Router();

const { stuffRegister, getStuff, getStuffById, deleteStuff, updateStuff, searchStuff, postLoginStuff } = require("../controllers/stuff.controller") 

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};

const {
    registerValidationSchema,
    updateStuffValidationSchema,
} = require("../validation/stuffValidation");


/**
 * @swagger
 * tags:
 *   name: Stuff
 *   description: Ishchi malumotlarini boshqarish uchun Api endpointlari
 */

/**
 * @swagger
 * /stuff/register:
 *   post:
 *     summary: Yangi Ishchi malumotlarini ro'yxatdan o'tkazish
 *     tags: [Stuff]
 *     description: Yangi foydalanuvchini ro'yxatdan yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstname:
 *                 type: string
 *                 description: ishchini ismi
 *               lastname: 
 *                 type: string
 *                 description: Ishchi familiyasi
 *               phone_number:
 *                 type: string
 *                 description: Ishchi telefon raqami
 *               login:
 *                 type: string
 *                 description: Ishchi logini
 *               parol:
 *                 type: string
 *                 description: Ishchi paroli
 *               is_active:
 *                 type: boolean
 *                 description: "Xodimning faol yoki nofaol ekanligini bildiradi (true/false)"
 *                 example: true
 *     responses:
 *       '201':
 *         description: Ishchi muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500': 
 *         description: Ichki server xatosi
 */
stuff.post("/register", validateSchema(registerValidationSchema), stuffRegister);


/**
 * @swagger
 * /stuff/getStuff:
 *   get:
 *     summary: Barcha Ishchi olish
 *     tags: [Stuff]
 *     description: Barcha Ishchi ro'yxatini olish
 *     responses: 
 *       '200':
 *         description: Ishchi ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
stuff.get("/getStuff", getStuff);


/**
 * @swagger
 * /stuff/getStuffById/{id}:
 *   get:
 *     summary: Ishchilarni ID bo'yicha olish
 *     tags: [Stuff]
 *     description: Ishchi ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Ishchi olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Ishchi muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Ishchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
stuff.get("/getStuffById/:id", getStuffById);


/**
 * @swagger
 * /stuff/deleteStuff/{id}:
 *   delete:
 *     summary: Delete a stuff by ID
 *     tags: [Stuff]
 *     description: Ishchi malumotlarini ID boyicha ochirish
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of stuff to delete
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Ishchi deleted succesfully
 *       '404':
 *         description: Ishchi not found
 *       '500':
 *         description: Internal server error 
 */
stuff.delete("/deleteStuff/:id", deleteStuff);


/**
 * @swagger
 * /stuff/updateStuff/{id}:
 *   put:
 *     summery: Ishchi malumotlarini yangilash
 *     tags: [Stuff]
 *     description: Ishchi ma'lumotlarini yangilash (masalan, firstname, lastname, phone_number va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Ishchi malumotlarini olish uchun ID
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
 *               firstname: 
 *                 type: string
 *                 description: Yangi ism
 *               lastname:
 *                 type: string
 *                 description: Yangi familiya
 *     responses:
 *       '200':        
 *         description: Ishchi muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Ishchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
stuff.put("/updateStuff/:id", validateSchema(updateStuffValidationSchema), updateStuff);


/**
 * @swagger
 * /stuff/searchStuff:
 *   get:
 *     summary: Ishchi malumotlarini qidirish
 *     tags: [Stuff]
 *     description: Ishchi qidirish (masalan, ism yoki logini bo'yisha)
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
stuff.get("/searchStuff", searchStuff);


/**
 * @swagger
 * /stuff/login:
 *   post:
 *     summary: Ishchi malumotlarini tizimga kirishi
 *     tags: [Stuff]
 *     description: Foydalanuvchini kiritilgan ma'lumotlar bilan tizimga kirishi
 *     requestBody:
 *       required: true
 *       content: 
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               login: 
 *                 type: string
 *                 description: Ishchi logini
 *               parol:
 *                 type: string
 *                 description: Ishchi paroli
 *     responses:
 *       '200':
 *         description: Ishchi muvaffaqiyatli tizimga kirdi
 *       '401':
 *         description: Noto'g'ri ma'lumotlar
 *       '500':
 *         description: Ichki server xatosi
 */
stuff.post("/login", postLoginStuff)
module.exports = { stuff };