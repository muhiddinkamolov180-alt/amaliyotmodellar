const Joi = require("joi");
 
const registerBranchValidationSchema = Joi.object({
    name: Joi.string(),
    address: Joi.string(),
    call_number: Joi.string().pattern(/^\+998\d{9}$/),
});

const updateBranchValidationSchema = Joi.object({
    name: Joi.string(),
    address: Joi.string(),
    call_number: Joi.string(). pattern(/^\+998\d{9}$/),
});

module.exports = {
    registerBranchValidationSchema,
    updateBranchValidationSchema,
};