const Joi = require("joi");

const roleValidationSchema = Joi.object({
    name: Joi.string(),
});

const updateRoleValidationSchema = Joi.object({
    name: Joi.string(),
});

module.exports = {
    roleValidationSchema,
    updateRoleValidationSchema,
};