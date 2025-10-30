import { z } from 'zod';

export enum OrderStatus {
  pending = 'pending',
  completed = 'completed',
  cancelled = 'cancelled'
}
export enum ExtendedOrderStatus {
  all = 'all',
  pending = 'pending',
  completed = 'completed',
  cancelled = 'cancelled'
}

export const extendedOrderStatus = ExtendedOrderStatus;

export const createOrderSchema=z.object({
  customer_name:z.string({ message:'El nombre del cliente es necesario' }).trim().min(1,{ message:'El nombre del cliente es necesario' }),
  item:z.string({ message:'El item es necesario' }).trim().min(1,{ message:'El item es necesario' }),
  quantity:z.number({ message:'La cantidad es necesaria' }).int({ message:'La cantidad debe ser un número entero' }),
  status: z.nativeEnum(OrderStatus, { message:'El estado es necesario' })
}).strict();
export const updateOrderSchema=createOrderSchema.extend({
  id:z.string({ message:'El id es necesario' }).uuid({ message:'El id debe ser un UUID válido' })
});
export type UpdateOrder=z.infer<typeof updateOrderSchema>;
export type CreateOrder=z.infer<typeof createOrderSchema>;


export const paginationSchema=z.object({
  page:z.number({ message:'La página es necesaria' }).min(1,{ message:'La página debe ser mayor a 0' }).int(),
  page_size:z.number({ message:'El límite es necesario' }).min(1,{ message:'El límite debe ser mayor a 0' }).int(),
  status:z.nativeEnum(extendedOrderStatus, { message:'El estado es necesario' }).optional().default(extendedOrderStatus.all)
}).strict();

export type Pagination=z.infer<typeof paginationSchema>;


export const orderSchema=z.object({
  id:z.string(),
  customer_name:z.string(),
  item:z.string(),
  quantity:z.number(),
  status:z.nativeEnum(OrderStatus),
  created_at:z.string()
});

export type Order=z.infer<typeof orderSchema>;
export const metaSchema=z.object({
  nextPage:z.number().nullable(),
  prevPage:z.number().nullable(),
  currentPage:z.number(),
  totalPages:z.number(),
  totalItems:z.number()
});

export type Meta=z.infer<typeof metaSchema>;
export const OrdersResponseSchema=z.object({
  orders:z.array(orderSchema),
  meta:metaSchema
});

export type OrdersResponse=z.infer<typeof OrdersResponseSchema>;

export const SuccessResponseSchema=z.object({
  statusCode:z.number(),
  message:z.string()
});

export const ErrorResponseSchema=z.object({
  statusCode:z.number(),
  message:z.string()
});

export type SuccessResponse=z.infer<typeof SuccessResponseSchema>;

export const uuidSchema=z.object({
  id:z.string().uuid({ message:'El id debe ser un UUID válido' })
}).strict();

export type Uuid=z.infer<typeof uuidSchema>;
