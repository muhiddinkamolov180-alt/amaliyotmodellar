const { Router } = require("express");
const stage = Router();

const { stageRegister,
    getStage,
    getStageById, 
    deleteStage,
    updateStage,
    searchStage
 } = require("../controllers/stage.controller");


 const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};

const {
    stageValidationSchema,
    updateStageValidationSchema,
} = require("../validation/stageValidation");


/**
 * @swagger
 * tags:
 *   name: Stage
 *   description: Foydalanuvchi boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /stage/register:
 *   post:
 *     summary: Yangi foydalanuvchini ro'yxatdan o'tkazish
 *     tags: [Stage] 
 *     description: Yangi foydalanuvchini ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Foydalanuvchining ismi
 *     responses:
 *       '201':
 *         description: Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */ 
stage.post("/register", validateSchema(stageValidationSchema), stageRegister);


/**
 * @swagger
 * /stage/getStage:
 *   get:
 *     summary: Barcha foydalanuvchilarni olish
 *     tags: [Stage]
 *     description: Barcha foydalanuvchilar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Foydalanuvchilar ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
stage.get("/getStage", getStage);


/**
 * @swagger
 * /stage/getStageById/{id}:
 *   get:
 *     summary: Foydalanuvchini ID bo'yicha olish
 *     tags: [Stage]
 *     description: Foydalanuvchini ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Foydalanuvchini olish uchun ID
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
stage.get("/getStageById/:id", getStageById);


/**
 * @swagger
 * /stage/deleteStage/{id}:
 *   delete:
 *     summary: Delete a stage by ID
 *     tags: [Stage]
 *     description: Delete a stage with the provided ID
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of stage to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Stage deleted succesfully
 *       '404':
 *         description: Stage not found
 *       '500':
 *         description: Internal server error
 */
stage.delete("/deleteStage/:id", deleteStage);


/**
 * @swagger
 * /stage/updateStage/{id}:
 *   put:
 *     summery: Foydalanuvchini yangilash
 *     tags: [Stage]
 *     description: Foydalanuvchi ma'lumotlarini yangilash (masalan name va boshqalar)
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
 *               name:
 *                 type: string
 *                 description: Yangi ism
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
stage.put("/updateStage/:id", validateSchema(updateStageValidationSchema), updateStage);


/**
 * @swagger
 * /stage/searchStage:
 *   get:
 *     summary: Foydalanuvchini qidirish
 *     tags: [Stage]
 *     description: Foydalanuvchini qidirish (masalan, name bo'yicha)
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
stage.get("/searchStage", searchStage);

module.exports = { stage };