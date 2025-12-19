const { Router } = require("express");
const all = Router();
 
const { stuff_roleRegister,
    getStuff_Role,
    getStuff_RoleById, 
    deleteStuff_Role,
 } = require("../controllers/stuff_role.controller");


 const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    registerValidationSchema,
} = require("../validation/stuff_roleValidation");


/**
 * @swagger
 * tags:
 *   name: Stuff_Role
 *   description: Hodimlarni ID larini boshqarish endpoitlari
 */

/**
 * @swagger
 * /all/register:
 *   post:
 *     summary: Yangi Hodimlarni ID sini ro'yxatdan o'tkazish
 *     tags: [Stuff_Role]
 *     description: Yangi Hodimlarni ID ro'yxatini yaratish
 *     requestBody:
 *       required: true 
 *       content: 
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               stuff_id:
 *                 type: string
 *                 description: Hodimlarni ID si
 *               role_id:
 *                 type: string
 *                 description: Hodimlarni ID si
 *     responses:
 *       '200':
 *         description: Hodimlarni ID si muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
all.post("/register", validateSchema(registerValidationSchema), stuff_roleRegister);


/**
 * @swagger
 * /all/getStuff_Role:
 *   get:
 *     summary: Barcha Hodimlarni ID sini olish
 *     tags: [Stuff_Role]
 *     description: Barcha Hodimlarni ID sini olish
 *     responses:
 *       '200':
 *         description: Hodimlarni ID si muvaffaqiyatli olindi
 *       '500':
 *         description: Ichki server xatosi
 */
all.get("/getStuff_Role", getStuff_Role);


/**
 * @swagger
 * /all/getStuff_RoleById/{id}:
 *   get:
 *     summary: Hodimlarni ID bo'yicha olish
 *     tags: [Stuff_Role]
 *     description: Hodimlarni ID bo'yicha olish
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: Hodimlarni olish uchun ID
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Hodimlarni ID si muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Hodimlarni ID si topilmadi
 *       '500':
 *         description: Ichki server xatosi        
 */
all.get("/getStuff_RoleById/:id", getStuff_RoleById);


/**
 * @swagger
 * /all/deleteStuff_Role/{id}:
 *   delete:
 *     summary: Hodimlarni malumotlarini ID boyicha ochirish
 *     tags: [Stuff_Role]
 *     description: Delete a stuff_role with the provided ID
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of stuff_role to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Stuff_Role deleted succesfully
 *       '404':
 *         description: Stuff_Role not found
 *       '500':
 *         description: Internal server error
 */
all.delete("/deleteStuff_Role/:id", deleteStuff_Role);

module.exports = { all };