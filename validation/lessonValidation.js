const Joi = require("joi");

const lessonValidationSchema = Joi.object({
  lesson_theme: Joi.string().required().min(2).max(200),
  lesson_number: Joi.number().required().min(1),
  lesson_date: Joi.string().required(),
  group_id: Joi.string().required().hex().length(24), 
});

const lessonUpdateValidationSchema = Joi.object({
  lesson_theme: Joi.string().min(2).max(200),
  lesson_number: Joi.number().min(1),
  lesson_date: Joi.date(),
  group_id: Joi.string().hex().length(24),
});
module.exports = { 
    lessonValidationSchema,
    lessonUpdateValidationSchema,
 };
