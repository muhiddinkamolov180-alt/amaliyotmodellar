const Joi = require("joi");

const registerValidationSchema = Joi.object({
    reason: Joi.string().required(),
    is_there: Joi.boolean().default(true),
    be_paid: Joi.boolean().required(true),
    students_id: Joi.string().required(),
    lesson_id: Joi.string().required(),
});
 
const updateStudent_LessonValidationSchema = Joi.object({
    reason: Joi.string().required(),
    is_there: Joi.boolean().default(true),
    be_paid: Joi.boolean().required(true),
    students_id: Joi.string().required(),
    lesson_id: Joi.string().required(),
})

module.exports = {
    registerValidationSchema,
    updateStudent_LessonValidationSchema,
};
