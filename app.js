import 'dotenv/config';
import express from 'express';
import userRouter from './routes/usersRoutes.js';
import productRouter from './routes/productsRoutes.js';

const app = express();

app.use(express.json());
app.use('/users', userRouter);
app.use('/products', productRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API de E-Commerce esta online !`);
});
