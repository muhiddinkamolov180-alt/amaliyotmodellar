const Joi = require("joi");

const reason_lidValidationSchema = Joi.object({
    reason_lid: Joi.string(),
});

const updateReason_LidValidationSchema = Joi.object({
    reason_lid: Joi.string(),
});

module.exports = {
    reason_lidValidationSchema,
    updateReason_LidValidationSchema,
};