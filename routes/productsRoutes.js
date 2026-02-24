import { Router } from 'express';
import ProductRepository from '../repository/ProductRepository.js';
import { productSchema, updateProductSchema, validateBody } from '../JOIvalidation.js';

const router = Router();

// READ - ALL
router.get(`/`, async (req, res) => {
  const result = await new ProductRepository().getAll();
  res.status(200).send(result);
});

// READ - ONE
router.get(`/:id`, async (req, res) => {
  const { id } = req.params;
  const result = await new ProductRepository().getById(id);
  res.status(200).send(result);
});

// CREATE
router.post(`/`, validateBody(productSchema), async (req, res) => {
  const { body } = req;
  const colunArray = ['name', 'price_in_cents', 'size'];
  const valuesArray = colunArray.reduce((acc, colunName) => {
    acc.push(body[colunName]);
    return acc;
  }, []);

  await new ProductRepository().insertOne(valuesArray);
  res.status(201).send(`Registrado com sucesso.`);
});

// UPDATE
router.put('/:id', validateBody(updateProductSchema), async (req, res) => {
  const { id } = req.params;
  const { name, price_in_cents, size } = req.body;
  const valuesArray = [name, price_in_cents, size];

  const result = await new ProductRepository().updateOne(id, valuesArray);
  res.status(200).json(result);
});

// DELETE - ONE
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const result = await new ProductRepository().deleteOne(id);
  res.status(200).json({ message: 'Deletado com sucesso', dados: result });
});

export default router;
