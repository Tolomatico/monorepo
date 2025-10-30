import {  UpdateOrder } from '@myorg/shared-types';
import { useMutation } from '@tanstack/react-query';
import { updateOrder } from '../services/updateOrder';


export default function useUpdateOrder(){
  return useMutation({
    mutationFn: async (order: UpdateOrder) => await  updateOrder(order)  
  });
}