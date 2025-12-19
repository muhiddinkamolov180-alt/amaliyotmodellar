const Joi = require("joi");

const registerValidationSchema = Joi.object({
    payment_last_date: Joi.string(),
    payment_date: Joi.string(),
    price: Joi.string().required(),
    is_paid: Joi.boolean().required(),
    total_attend: Joi.string(),
    students_id: Joi.string().optional(),
});

const updatePaymentValidationSchema = Joi.object({
    payment_last_date: Joi.string(),
    payment_date: Joi.string(),
    price: Joi.string().required(),
    is_paid: Joi.boolean().required(),
    total_attend: Joi.string(),
    students_id: Joi.string().optional(),
});

module.exports = {
    registerValidationSchema,
    updatePaymentValidationSchema,
};