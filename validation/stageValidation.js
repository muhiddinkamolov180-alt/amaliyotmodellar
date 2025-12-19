const Joi = require("joi");

const stageValidationSchema = Joi.object({
    name: Joi.string(),
});

const updateStageValidationSchema = Joi.object({
    name: Joi.string(),
});

module.exports = {
    stageValidationSchema,
    updateStageValidationSchema,
};