import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteOrder } from '../services/deleteOrder';
import { Order, SuccessResponse } from '@myorg/shared-types';
import { toast } from 'sonner';

export const useDeleteOrder=()=>{
  const queryClient=useQueryClient();
  return useMutation({
    mutationFn:async(id:Order['id'])=>await deleteOrder(id),
    onSuccess:(data:SuccessResponse)=>{
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError:(error)=>{
      toast.error(error.message);
    }
  });
};