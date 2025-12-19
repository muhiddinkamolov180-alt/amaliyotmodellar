const Joi = require("joi");

const lid_statusValidationSchema = Joi.object({
    status: Joi.string(),
});

const updateLid_statusValidationSchema = Joi.object({
    status: Joi.string(),
});

module.exports = {
    lid_statusValidationSchema,
    updateLid_statusValidationSchema,
};