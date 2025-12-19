const Joi = require("joi");

const registerValidationSchema = Joi.object({
    first_name: Joi.string(),
    last_name: Joi.string(),
    phone_number: Joi.string().required().pattern(/^\+998\d{9}$/),
    birthday: Joi.string().optional(),
    gender: Joi.string().optional(),
    lid_id: Joi.string(),
});

const updateStudentsValidationSchema = Joi.object({
    first_name: Joi.string(),
    last_name: Joi.string(),
    phone_number: Joi.string().required().pattern(/^\+998\d{9}$/),
    birthday: Joi.string(). optional(),
    gender: Joi.string(). optional(),
    lid_id: Joi.string(),
});

module.exports = {
    registerValidationSchema,
    updateStudentsValidationSchema,
};
