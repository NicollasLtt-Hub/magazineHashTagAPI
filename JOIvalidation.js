import Joi from 'joi';

export const userSchema = Joi.object({
  name: Joi.string().min(3).max(30).required().messages({
    'string.empty': 'O nome não pode estar vazio',
    'any.required': 'O campo nome é obrigatório',
  }),
  surname: Joi.string().min(2).max(30).required(),
  email: Joi.string().email().required().messages({
    'string.email': 'O formato do e-mail é inválido',
  }),
  password: Joi.string().min(6).required(),
});

export const updateUserSchema = userSchema.fork(
  ['name', 'surname', 'email', 'password'],
  (schema) => schema.optional(),
);

export const productSchema = Joi.object({
  name: Joi.string().min(2).max(60).required().messages({
    'string.empty': 'O nome do produto não pode estar vazio',
    'any.required': 'O campo nome é obrigatório',
  }),
  price_in_cents: Joi.number().integer().positive().required().messages({
    'number.base': 'O preço deve ser um número',
    'number.integer': 'O preço deve ser um número inteiro (em centavos)',
    'number.positive': 'O preço deve ser maior que zero',
    'any.required': 'O campo preço é obrigatório',
  }),
  size: Joi.string().min(1).max(20).required().messages({
    'string.empty': 'O tamanho não pode estar vazio',
    'any.required': 'O campo tamanho é obrigatório',
  }),
});

export const updateProductSchema = productSchema.fork(
  ['name', 'price_in_cents', 'size'],
  (schema) => schema.optional(),
);

export const validateBody = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const messages = error.details.map((detail) => detail.message);
      return res.status(400).json({ errors: messages });
    }

    next();
  };
};
