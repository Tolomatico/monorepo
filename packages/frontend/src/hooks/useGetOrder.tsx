import { useQuery } from '@tanstack/react-query';
import { getOrder } from '../services/getOrder';
import { Order } from '@myorg/shared-types';

export default function useGetOrder(id: string){
  return useQuery<Order>({
    queryKey:['order', id],
    queryFn:()=>getOrder(id),
    enabled: !!id
  });
}

