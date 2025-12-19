const Joi = require("joi");

const registerValidationSchema = Joi.object({
    students_id: Joi.string().required(),
    group_id: Joi.string().required(),
});

module.exports = {
    registerValidationSchema,
};