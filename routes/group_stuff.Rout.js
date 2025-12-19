const { Router } = require("express");
const grostf = Router();

const { group_stuffRegister, 
    getGroup_Stuff, 
    getGroup_StuffById, 
    deleteGroup_Stuff, 
} = require("../controllers/group_stuff.controller");


const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    registerValidationSchema,
} = require("../validation/group_stuffValidation");


/**
 * @swagger
 * tags:
 *   name: Group_Stuff
 *   description: Oquvchi malumotlarini ID larini boshqarish endpoitlari
 */

/**
 * @swagger
 * /grostf/register:
 *   post:
 *     summary: Yangi Oquvchi malumotlarini ID sini bilan ro'yxatdan o'tkazish
 *     tags: [Group_Stuff]
 *     description: Yangi Oquvchi malumotlarini ID ro'yxatini yaratish
 *     requestBody:
 *       required: true 
 *       content: 
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               group_id:
 *                 type: string
 *                 description: Oquvchi malumotlarini ID si
 *               stuff_id:
 *                 type: string
 *                 description: Oquvchi malumotlarini ID si
 *     responses:
 *       '200':
 *         description: Oquvchi malumotlarini ID si muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
grostf.post("/register", validateSchema(registerValidationSchema), group_stuffRegister);


/**
 * @swagger
 * /grostf/getGroup_Stuff:
 *   get:
 *     summary: Barcha Oquvchi malumotlarini ID sini olish
 *     tags: [Group_Stuff]
 *     description: Barcha Oquvchi malumotlarini ID sini olish
 *     responses:
 *       '200':
 *         description: Foydalanuvchilarni ID si muvaffaqiyatli olindi
 *       '500':
 *         description: Ichki server xatosi
 */
grostf.get("/getGroup_Stuff", getGroup_Stuff);


/**
 * @swagger
 * /grostf/getGroup_StuffById/{id}:
 *   get:
 *     summary: Barcha Oquvchi malumotlarini ID bo'yicha olish
 *     tags: [Group_Stuff]
 *     description: Oquvchi malumotlarini ID bo'yicha olish
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: Oquvchi malumotlarini olish uchun ID
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Oquvchi malumotlarini ID si muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Oquvchi malumotlarini ID si topilmadi
 *       '500':
 *         description: Ichki server xatosi        
 */
grostf.get("/getGroup_StuffById/:id", getGroup_StuffById);


/**
 * @swagger
 * /grostf/deleteGroup_Stuff/{id}:
 *   delete:
 *     summary: Oquvchi malumotlarini ID boyicha ochirish
 *     tags: [Group_Stuff]
 *     description: Oquvchi malumotlarini ID boyicha ochirish
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of Oquvchi malumotlarini to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Group_Gtuff deleted succesfully
 *       '404':
 *         description: Group_Stuff not found
 *       '500':
 *         description: Internal server error
 */
grostf.delete("/deleteGroup_Stuff/:id", deleteGroup_Stuff);



module.exports = { grostf };