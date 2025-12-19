const Joi = require("joi");

const registerValidationSchema = Joi.object({
    group_id: Joi.string().required(),
    stuff_id: Joi.string().required(),
});

module.exports = {
    registerValidationSchema,
};