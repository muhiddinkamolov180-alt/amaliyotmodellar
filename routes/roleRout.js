const { Router } = require("express");
const role = Router();

const { roleRegister, getRole, getRoleById, deletedRole, updateRole, searchRole } = require("../controllers/role.controller");

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};

const {
    roleValidationSchema,
    updateRoleValidationSchema,
} = require("../validation/roleValidation");


/**
 * @swagger
 * tags:
 *   name: Role
 *   description: Yangi Jamoa ro'yxatini boshqatish uchun API endpointlari
 */

/**
 * @swagger
 * /role/register:
 *   post:
 *     summary: Yangi Jamoa ro'yxatdan o'tkazish
 *     tags: [Role]
 *     description: Yangi Jamoani ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties: 
 *               name:
 *                 type: string
 *                 description: Jamoa ishtirokchilarini ismi
 *     responses:
 *       '201':
 *         description: Jamoa malumotlari muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
role.post("/register", validateSchema(roleValidationSchema), roleRegister);


/**
 * @swagger
 * /role/getRole:
 *   get:
 *     summary: Jamoa malumotlarini olish
 *     tags: [Role]
 *     description: Jamoa malumotlarini ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Jamoa malumotlarini ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
role.get("/getRole", getRole);


/**
 * @swagger
 * /role/getRoleById/{id}:
 *   get:
 *     summary: Jamoa malumotlarini ID bo'yicha olish
 *     tags: [Role]
 *     description: Jamoa malumotlarini ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Jamoa malumotlarini olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Jamoa malumotlarini muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Jamoa malumotlarini topilmadi
 *       '500': 
 *         description: Ichki server xatosi
 */
role.get("/getRoleById/:id", getRoleById);


/**
 * @swagger
 * /role/deletedRole/{id}:
 *   delete:
 *     summary: Jamoa malumotlarini ID boyicha ochirish
 *     tags: [Role]
 *     description: Delete a role with the provided ID
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of role to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Role deleted succesfully
 *       '404':
 *         description: Role not found
 *       '500':
 *         description: Internal server error
 */
role.delete("/deletedRole/:id", deletedRole);


/**
 * @swagger
 * /role/updateRole/{id}:
 *   put:
 *     summery: Jamoa malumotlarini yangilash
 *     tags: [Role]
 *     description: Jamoa malumotlarini ismini yangilash 
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Jamoa malumotlarini olish uchun ID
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
 *         description: Jamoa malumotlarini muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Jamoa malumotlarini topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
role.put("/updateRole/:id", validateSchema(updateRoleValidationSchema), updateRole);


/**
 * @swagger
 * /role/searchRole:
 *   get:
 *     summary: Jamoa malumotlarini qidirish
 *     tags: [Role]
 *     description: Jamoa malumotlarini qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv so'rovi orqali Jamoa malumotlarini izlash
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Jamoa malumotlarini topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
role.get("/searchRole", searchRole);

module.exports = { role };