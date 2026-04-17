import { celebrate, Joi, Segments } from 'celebrate';

export const registerUserValidation = celebrate(
  {
    [Segments.BODY]: Joi.object({
      name: Joi.string().required(),
      email: Joi.string().email().required(),
      password: Joi.string().min(8).required(),
    }),
  },
  {
    abortEarly: false,
  },
);

export const loginUserValidation = celebrate(
  {
    [Segments.BODY]: Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().required(),
    }),
  },
  {
    abortEarly: false,
  },
);

export const requestResetEmailSchema = celebrate({
  [Segments.BODY]: Joi.object({
    email: Joi.string().email().required(),
  }),
});

export const resetPasswordSchema = celebrate({
  [Segments.BODY]: Joi.object({
    password: Joi.string().min(8).required(),
    token: Joi.string().required(),
  }),
});
