const { Router } = require("express");
const list = Router();

const { lid_statusRegister,
    getLid_Status,
    getLid_StatusById,
    deleteLid_Status,
    updateLid_Status,
 } = require("../controllers/lid_status.controller");

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    lid_statusValidationSchema,
    updateLid_statusValidationSchema,
} = require("../validation/lid_statusValidation");


/**
 * @swagger
 * tags:
 *   name: Lid_Status
 *   description: Lid_Status ro'yxatini boshqatish uchun API endpointlari
 */

/**
 * @swagger
 * /list/register:
 *   post:
 *     summary: Yangi Lid_Statusni ro'yxatdan o'tkazish
 *     tags: [Lid_Status]
 *     description: Yangi Lid_Status ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties: 
 *               status:
 *                 type: string
 *                 description: Lid_Status activligi
 *     responses:
 *       '201':
 *         description: Lid_Status muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
list.post("/register", validateSchema(lid_statusValidationSchema), lid_statusRegister);


/**
 * @swagger
 * /list/getLid_Status:
 *   get:
 *     summary: Lid_Statusni olish
 *     tags: [Lid_Status]
 *     description: Lid_Statusni ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Lid_Statusni ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
list.get("/getLid_Status", getLid_Status);


/**
 * @swagger
 * /list/getLid_StatusById/{id}:
 *   get:
 *     summary: Lid_Statusni ID bo'yicha olish
 *     tags: [Lid_Status]
 *     description: Lid_Statusni ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Lid_Status malumotlarini olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Lid_Status muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Lid_Status topilmadi
 *       '500': 
 *         description: Ichki server xatosi
 */
list.get("/getLid_StatusById/:id", getLid_StatusById);


/**
 * @swagger
 * /list/deleteLid_Status/{id}:
 *   delete:
 *     summary: Lid_Status ID boyicha malumotlarni ochirish
 *     tags: [Lid_Status]
 *     description: Delete a lid_status with the provided ID
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of lid_status to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Lid_Status deleted succesfully
 *       '404':
 *         description: Lid_Status not found
 *       '500':
 *         description: Internal server error
 */
list.delete("/deleteLid_Status/:id", deleteLid_Status);


/**
 * @swagger
 * /list/updateLid_Status/{id}:
 *   put:
 *     summery: Lid_Status yangilash
 *     tags: [Lid_Status]
 *     description: Lid_Status yangilash 
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Status olish uchun ID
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
 *               status:
 *                 type: string
 *                 description: Lid_Status activligi
 *     responses:
 *       '200':        
 *         description: Lid_Status muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Lid_Status topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
list.put("/updateLid_Status/:id", validateSchema(updateLid_statusValidationSchema), updateLid_Status);



module.exports = { list };