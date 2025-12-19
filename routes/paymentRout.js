const { Router } = require("express");
const payme = Router();

const { paymentRegister,
    getPayment,
    getPaymentById,
    deletePayment,
    updatePayment,
 } = require("../controllers/payment.controller");

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    registerValidationSchema,
    updatePaymentValidationSchema,
} = require("../validation/paymentValidation");


/**
 * @swagger
 * tags:
 *   name: Payment
 *   description: To'lovlarni boshqarish uchun Api endpointlari
 */

/**
 * @swagger
 * /payme/register:
 *   post:
 *     summary: Yangi Paynet sanasini ro'yxatdan o'tkazish
 *     tags: [Payment]
 *     description: Yangi to'lovni ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               payment_last_date:
 *                 type: string
 *                 description: To'lov qilingan sana
 *               payment_date: 
 *                 type: string
 *                 description: To'lov qilinadigan sana
 *               price:
 *                 type: string
 *                 description: Narx
 *               is_paid:
 *                 type: boolean
 *                 description: To'langan yoki to'lanmaganligi 
 *               total_attend:
 *                 type: string
 *                 description: Bir oy ichidagi darslar
 *               students_id:
 *                 type: string
 *                 description: O'quvchilarning ID si
 *     responses:
 *       '201':
 *         description: To'lov sanalari muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500': 
 *         description: Ichki server xatosi
 */
payme.post("/register", validateSchema(registerValidationSchema), paymentRegister);


/**
 * @swagger
 * /payme/getPayment:
 *   get:
 *     summary: Barcha Paynet ro'yxatini olish
 *     tags: [Payment]
 *     description: Barcha to'lovlar ro'yxatini olish
 *     responses: 
 *       '200':
 *         description: To'lovlar ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
payme.get("/getPayment", getPayment);


/**
 * @swagger
 * /payme/getPaymentById/{id}:
 *   get:
 *     summary: Barcha Paynetlarni ID bo'yicha olish
 *     tags: [Payment]
 *     description: To'lovlarni ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: To'lovlar ro'yxatini olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: To'lovlar ro'yxatini muvaffaqiyatli qaytarildi
 *       '400':
 *         description: To'lovlar ro'yxatini topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
payme.get("/getPaymentById/:id", getPaymentById);


/**
 * @swagger
 * /payme/deletePayment/{id}:
 *   delete:
 *     summary: Barcha Paynetlarni ID boyicha ochirish
 *     tags: [Payment]
 *     description: Delete a payment with the provided ID 
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of payment to delete
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Payment deleted succesfully
 *       '404':
 *         description: Payment not found
 *       '500':
 *         description: Internal server error 
 */
payme.delete("/deletePayment/:id", deletePayment);


/**
 * @swagger
 * /payme/updatePayment/{id}:
 *   put:
 *     summary: Paynetlar ro'yxatidagi malumotlarni yangilash yangilash 
 *     tags: [Payment]
 *     description: To'lovlar ro'yxatini yangilash (masalan, payment_last_date, payment_date, price, is_paid va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: To'lovlar ro'yxatini olish uchun ID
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
 *               payment_last_date:
 *                 type: string
 *                 description: To'lov qilingan sana
 *               payment_date: 
 *                 type: string
 *                 description: To'lov qilinadigan sana
 *               price:
 *                 type: string
 *                 description: Narx
 *               is_paid:
 *                 type: boolean
 *                 description: To'langan yoki to'lanmaganligi
 *               total_attend:
 *                 type: string
 *                 description: Bir oy ichidagi darslar
 *               students_id:
 *                 type: string
 *                 description: O'quvchilarning ID si
 *     responses:
 *       '200':        
 *         description: To'lovlar ro'yxatini muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: To'lovlar ro'yxati topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
payme.put("/updatePayment/:id", validateSchema(updatePaymentValidationSchema), updatePayment);

module.exports = { payme };