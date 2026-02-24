import { Router } from 'express';
import UserRepository from '../repository/UserRepository.js';
import { userSchema, updateUserSchema, validateBody } from '../JOIvalidation.js';

const router = Router();
//READ - ALL
router.get(`/`, async (req, res) => {
  const result = await new UserRepository().getAll();
  res.status(200).send(result);
});
//READ - ONE
router.get(`/:id`, async (req, res) => {
  const { id } = req.params;
  const result = await new UserRepository().getById(id);
  res.status(200).send(result);
});
//CREATE
router.post(`/`, validateBody(userSchema), async (req, res) => {
  const { body } = req;
  const colunArray = ['name', 'surname', 'email', 'password'];
  const valuesArray = colunArray.reduce((acc, colunName) => {
    acc.push(body[colunName]);
    return acc;
  }, []);
  await new UserRepository().insertOne(valuesArray);
  res.status(201).send(`Registado com sucesso.`);
});
//UPDATE
router.put('/:id', validateBody(updateUserSchema), async (req, res) => {
  const { id } = req.params;
  const { name, surname, email } = req.body;
  const valuesArray = [name, surname, email];

  const result = await new UserRepository().updateOne(id, valuesArray);
  res.status(200).json(result);
});
//DELETE - ONE
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const result = await new UserRepository().deleteOne(id);
  res.status(200).json({ message: 'Deletado com sucesso', dados: result });
});

export default router;
