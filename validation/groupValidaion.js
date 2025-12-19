const Joi = require("joi");

const groupRegisterValidationSchema = Joi.object({
  group_name: Joi.string().required().min(2).max(100),
  lesson_start_time: Joi.string().required(), 
  lesson_continuous: Joi.number(),
  lesson_week_day: Joi.string().required(),
  room_number: Joi.string().required().trim().max(20),
  room_floor: Joi.number().required().min(1).max(100),
  lessons_quant: Joi.number().required().min(1).max(50),
  is_active: Joi.boolean().default(true),
  stage_id: Joi.string().required(),
  branch_id: Joi.string().required(),
});


const updateGroupValidationSchema = Joi.object({
  group_name: Joi.string().min(2).max(100),
  lesson_start_time: Joi.string(),
  lesson_continuous: Joi.number(),
  lesson_week_day: Joi.string(),
  room_number: Joi.string().trim().max(20),
  room_floor: Joi.number().min(1).max(100),
  lessons_quant: Joi.number().min(1).max(50),
  is_active: Joi.boolean().default(true),
  stage_id: Joi.string().required(),
  branch_id: Joi.string().required(),
});

module.exports = {
  groupRegisterValidationSchema,
  updateGroupValidationSchema,
};
