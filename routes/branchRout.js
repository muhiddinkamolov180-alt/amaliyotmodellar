const { Router } = require("express");
const branch = Router();

const { postBranch,
    getBranch,
    getBranchById,
    deleteBranch,
    updateBranch,
    searchBranch,
 } = require("../controllers/branch.controller");

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    registerBranchValidationSchema,
    updateBranchValidationSchema,
} = require("../validation/branchValidation");



/**
 * @swagger
 * tags:
 *   name: Branch
 *   description: Barcha Yirik Companiya malumotlarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /branch/register:
 *   post:
 *     summary: Yangi Yirik Companiya malumotlarini ro'yxatdan o'tkazish
 *     tags: [Branch] 
 *     description: Yangi Yirik Companiya ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Yirik Companiya nomi
 *               address:
 *                 type: string
 *                 description: Yirik Companiya joylashgan manzil
 *               call_number: 
 *                 type: string
 *                 description: Yirik Companiya telefon raqami
 *     responses:
 *       '201':
 *         description: Yirik Companiya muvaffaqiyatli ro'yxatdan o'tkazildi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */ 
branch.post("/register", validateSchema(registerBranchValidationSchema), postBranch);


/**
 * @swagger
 * /branch/getBranch:
 *   get:
 *     summary: Barcha Yirik Companiya malumotini olish
 *     tags: [Branch]
 *     description: Barcha Yirik Companiyani ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Yirik Companiya malumotlari ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
branch.get("/getBranch",getBranch);


/**
 * @swagger
 * /branch/getBranchById/{id}:
 *   get:
 *     summary: Yirik Companiya malumotlarini ID bo'yicha olish
 *     tags: [Branch]
 *     description: Yirik Companiya ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Yirik Companiyani olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Yirik Companiya malumotlari muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Yirik Companiya malumotlari topilmadi
 *       '500': 
 *         description: Ichki server xatosi
 */
branch.get("/getBranchById/:id",getBranchById);


/**
 * @swagger
 * /branch/deleteBranch/{id}:
 *   delete:
 *     summary: Yirik Companiya malumotlarini ID boyicha ochirish
 *     tags: [Branch]
 *     description: Yirik Companiya malumotlarini ID ochirish
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of branch to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Branch deleted succesfully
 *       '404':
 *         description: Branch not found
 *       '500':
 *         description: Internal server error
 */
branch.delete("/deleteBranch/:id",deleteBranch);


/**
 * @swagger
 * /branch/updateBranch/{id}:
 *   put:
 *     summary: Yirik Companiya malumotlarini ID boyicha yangilash
 *     tags: [Branch]
 *     description: Yirik Companiya ma'lumotlarini yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Yirik Companiya olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *     required: true
 *     content: 
 *       application/json:
 *         schema: 
 *           type: object
 *           properties:
 *             name:
 *               type: string
 *               description: Yangi nom
 *             address: 
 *                type: string
 *                description: Yangi manzil 
 *     responses:
 *       '200':        
 *         description: Yirik Companiya muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Yirik Companiya topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
branch.put("/updateBranch/:id", validateSchema(updateBranchValidationSchema), updateBranch);


/**
 * @swagger
 * /branch/searchBranch:
 *   get:
 *     summary: Yirik Companiya malumotlarini qidirish
 *     tags: [Branch]
 *     description: Yirik Companiya malumotlarini qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv so'rovi orqali filialni izlash
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Yirik Companiya topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
branch.get("/searchBranch", searchBranch);

module.exports = { branch };