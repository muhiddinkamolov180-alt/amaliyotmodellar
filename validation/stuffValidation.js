const Joi = require("joi");

const registerValidationSchema = Joi.object({
  firstname: Joi.string().required().trim().min(2).max(50),
  lastname: Joi.string().required().trim().min(2).max(50),
  phone_number: Joi.string().required().pattern(/^\+998\d{9}$/),
  login: Joi.string().required().trim().min(3).max(30),
  parol: Joi.string()
    .required()
    .min(8)
    .max(30)
    .pattern(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/
    ),
  is_active: Joi.boolean().default(true),
});

const updateStuffValidationSchema = Joi.object({
  firstname: Joi.string().trim().min(2).max(50),
  lastname: Joi.string().trim().min(2).max(50),
  phone_number: Joi.string().pattern(/^\+998\d{9}$/),
  login: Joi.string().trim().min(3).max(30),
  parol: Joi.string()
    .min(8)
    .max(30)
    .pattern(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/
    ),
  is_active: Joi.boolean(),
});

module.exports = {
  registerValidationSchema,
  updateStuffValidationSchema,
};
