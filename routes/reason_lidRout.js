const { Router } = require("express");
const reason = Router();

const { reason_lidRegister,
    getReason_Lid,
    getReason_LidById,
    deleteReason_Lid,
    updateReason_Lid,
 } = require("../controllers/reason_lid.controller");

 const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    reason_lidValidationSchema,
    updateReason_LidValidationSchema,
} = require("../validation/reason_lidValidation");


/**
 * @swagger
 * tags:
 *   name: Reason_Lid
 *   description: Advakat malumotlarini ro'yxatini boshqatish uchun API endpointlari
 */

/**
 * @swagger
 * /reason/register:
 *   post:
 *     summary: Yangi Advakat malumotlari ro'yxatdan o'tkazish
 *     tags: [Reason_Lid]
 *     description: Yangi Advakat malumotlari ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties: 
 *               reason_lid:
 *                 type: string
 *                 description: Advakat ismi
 *     responses:
 *       '201':
 *         description: Advakat malumotlari muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
reason.post("/register",validateSchema(reason_lidValidationSchema), reason_lidRegister);


/**
 * @swagger
 * /reason/getReason_Lid:
 *   get:
 *     summary: Advakat malumotlari olish
 *     tags: [Reason_Lid]
 *     description: Advakat malumotlari ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Advakat malumotlari ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
reason.get("/getReason_Lid", getReason_Lid);


/**
 * @swagger
 * /reason/getReason_LidById/{id}:
 *   get:
 *     summary: Advakat malumotlari ID bo'yicha olish
 *     tags: [Reason_Lid]
 *     description: Advakat malumotlari ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Advakat malumotlari olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Advakat malumotlari muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Advakat malumotlari topilmadi
 *       '500': 
 *         description: Ichki server xatosi
 */
reason.get("/getReason_LidById/:id", getReason_LidById);


/**
 * @swagger
 * /reason/deleteReason_Lid/{id}:
 *   delete:
 *     summary: Advakat malumotlari ID boyicha ochirish
 *     tags: [Reason_Lid]
 *     description: Delete a reason_lid with the provided ID
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of reason_lid to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Reason_Lid deleted succesfully
 *       '404':
 *         description: Reason_Lid not found
 *       '500':
 *         description: Internal server error
 */
reason.delete("/deleteReason_Lid/:id", deleteReason_Lid);


/**
 * @swagger
 * /reason/updateReason_Lid/{id}:
 *   put:
 *     summery: Advakat malumotlari yangilash
 *     tags: [Reason_Lid]
 *     description: Advakat malumotlari fikrini yangilash 
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Advakat malumotlari olish uchun ID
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
 *               reason_lid:
 *                 type: string
 *                 description: Yangi ism
 *     responses:
 *       '200':        
 *         description: Advakat malumotlari fikrini muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Advakat malumotlari topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
reason.put("/updateReason_Lid/:id", validateSchema(updateReason_LidValidationSchema), updateReason_Lid);
module.exports = {reason};