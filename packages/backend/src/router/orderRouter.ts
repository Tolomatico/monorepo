import { Router } from 'express';
import { OrderController } from '../controller/orderController';
import { OrderService } from '../services/orderService';
import { validate, validateParams } from '../middlewares/validate';
import { createOrderSchema, updateOrderSchema, uuidSchema } from '@myorg/shared-types';
import { prisma } from '../config/db';
import { paginationValidate } from '../middlewares/pagination';

const orderService = new OrderService(prisma);
const orderController = new OrderController(orderService);

const router = Router();

router.post('/', validate(createOrderSchema), orderController.createOrder);
router.delete('/:id', validateParams(uuidSchema), orderController.deleteOrder);
router.get('/', paginationValidate, orderController.getOrders);
router.get('/:id', validateParams(uuidSchema), orderController.getOrder);
router.put('/:id', validateParams(uuidSchema), validate(updateOrderSchema), orderController.updateOrder);

export default router;