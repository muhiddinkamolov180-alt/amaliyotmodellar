const { Router } = require("express");
const group = Router();

const { postRegister,
    getGroup,
    getGroupById,
    deleteGroup,
    updateGroup,
    searchGroup
 } = require("../controllers/group.controller");

const validateSchema = (schema) => (req, res, next) => {
    const validationResult = schema.validate(req.body);
    if (validationResult.error) {
        return res.status(400).send(validationResult.error.details[0].message);
    }
    next();
};
const {
    groupRegisterValidationSchema,
    updateGroupValidationSchema,
} = require("../validation/groupValidaion");


/**
 * @swagger
 * tags: 
 *   name: Group
 *   description: Sinflarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /group/register:
 *   post:
 *     summary: Yangi Guruh ro'yxatdan o'tkazish
 *     tags: [Group] 
 *     description: Yangi Guruh ro'yxatini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               group_name:
 *                 type: string
 *                 description: Sinflarni nomi
 *               lesson_start_time:
 *                 type: string
 *                 description: Darsning boshlash vaqti
 *               lesson_continuous: 
 *                 type: string
 *                 description: Dars uchun ajratilgan vaqt
 *               lesson_week_day:
 *                 type: string
 *                 description: Haftadagi dars kunlari
 *               room_number:
 *                 type: string
 *                 description: Honaning raqami
 *               room_floor:
 *                 type: string
 *                 description: Honaning qavati
 *               lessons_quant:
 *                 type: string
 *                 description: Haftasiga nechta dars bolishi
 *               is_active:
 *                 type: boolean
 *                 description: "Guruhning faol yoki Sinflarni ekanligini bildiradi (true/false)"
 *                 example: true
 *               stage_id:
 *                 type: string
 *                 Description: Oquvchilarning ID si
 *               branch_id:
 *                 type: string
 *                 description: Oquvchilarning ID si
 *     responses:
 *       '201':
 *         description: Sinflarni muvaffaqiyatli ro'yxatdan o'tkazildi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */ 
group.post("/register", validateSchema(groupRegisterValidationSchema), postRegister);


/**
 * @swagger
 * /group/getGroup:
 *   get:
 *     summary: Barcha guruhlarni olish
 *     tags: [Group]
 *     description: Barcha guruhlar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Guruhlarning ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
group.get("/getGroup", getGroup);


/**
 * @swagger
 * /group/getGroupById/{id}:
 *   get:
 *     summary: Guruhni ID bo'yicha olish
 *     tags: [Group]
 *     description: Guruhni ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Guruhni olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Guruh muvaffaqiyatli qaytarildi
 *       '400':
 *         description: Guruh topilmadi
 *       '500': 
 *         description: Ichki server xatosi
 */
group.get("/getGroupById/:id", getGroupById);


/**
 * @swagger
 * /group/deleteGroup/{id}:
 *   delete:
 *     summary: Delete a group by ID
 *     tags: [Group]
 *     description: Delete a group with the provided ID
 *     parameters: 
 *       - in: path
 *         name: id
 *         description: ID of group to delete 
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       '200':
 *         description: Group deleted succesfully
 *       '404':
 *         description: Group not found
 *       '500':
 *         description: Internal server error
 */
group.delete("/deleteGroup/:id", deleteGroup);


/**
 * @swagger
 * /group/updateGroup/{id}:
 *   put:
 *     summary: Guruhlarni yangilash
 *     tags: [Group]
 *     description: Guruhni ma'lumotlarini yangilash (masalan, group_name, lesson_start_time, lesson_continuous, lesson_week_day va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Guruhlarni olish uchun ID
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
 *               group_name:
 *                 type: string
 *                 description: yangi guruh nomi
 *               lesson_start_time: 
 *                 type: string
 *                 description: Yangi dars vaqti
 *               lesson_continuous:
 *                 type: string
 *                 description: Yangi dars soati
 *               lesson_week_day:
 *                 type: string
 *                 description: Yangi hafta kunlari 
 *               stage_id:
 *                 type: string
 *                 description: Guruhga tegishli bosqich ID
 *     responses:
 *       '200':        
 *         description: Guruh muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Guruh topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
group.put("/updateGroup/:id",validateSchema(updateGroupValidationSchema), updateGroup);


/**
 * @swagger
 * /group/searchGroup:
 *   get:
 *     summary: Guruhlarni qidirish
 *     tags: [Group]
 *     description: Guruhlarni qidirish (masalan, group_name, lesson_start_time, lesson_continuous, lesson_week_day bo'yicha)
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv so'rovi orqali guruhni izlash
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Guruh topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
group.get("/searchGroup", searchGroup);

module.exports = { group }