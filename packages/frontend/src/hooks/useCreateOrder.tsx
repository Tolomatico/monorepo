import { CreateOrder } from '@myorg/shared-types';
import { useMutation } from '@tanstack/react-query';
import { createOrder } from '../services/createOrder';


export default function useCreateOrder(){
  return useMutation({
    mutationFn: async (order: CreateOrder) => await  createOrder(order)  
  });
}