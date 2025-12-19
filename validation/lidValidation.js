const Joi = require("joi");

const registerValidationSchema = Joi.object({
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
  phone_number: Joi.string().required().pattern(/^\+998\d{9}$/),
  test_date: Joi.string().required(),
  trial_lesson_date: Joi.string().required(),
  trial_lesson_time: Joi.string().required(),
  stage_id: Joi.string().optional(),
  group_id: Joi.string().optional(),
  lid_status_id: Joi.string().optional(),
  reason_lid_id: Joi.string().optional(),
});

const updateLidValidationSchema = Joi.object({
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
  phone_number: Joi.string().required().pattern(/^\+998\d{9}$/),
  test_date: Joi.string().optional(),
  trial_lesson_date: Joi.string().optional(),
  trial_lesson_time: Joi.string().optional(),
  stage_id: Joi.string().optional(),
  group_id: Joi.string().optional(),
  lid_status_id: Joi.string().optional(),
  reason_lid_id: Joi.string().optional(),
});

module.exports = {
  registerValidationSchema,
  updateLidValidationSchema,
};
