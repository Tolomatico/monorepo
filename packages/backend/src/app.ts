import express from 'express';
import  orderRouter from './router/orderRouter';
import cors from 'cors';
import { corsOptions } from './config/cors';

const app=express();
const port=process.env.PORT || 8080;

app.use(cors(corsOptions));
app.use(express.json());
app.use('/api/orders',orderRouter);

app.listen(port,()=>{
  console.log(`Server is running on port ${port}`);
});