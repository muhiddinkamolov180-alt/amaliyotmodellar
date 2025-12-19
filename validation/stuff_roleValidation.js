const Joi = require("joi");

const registerValidationSchema = Joi.object({
    stuff_id: Joi.string().required(),
    role_id: Joi.string().required(),
});

module.exports = {
    registerValidationSchema,
};