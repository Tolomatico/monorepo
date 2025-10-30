import { useQuery } from '@tanstack/react-query';
import { getOrders } from '../services/getOrders';
import { ExtendedOrderStatus, OrdersResponse, Pagination } from '@myorg/shared-types';

interface UseGetOrdersParams extends Pagination {
  filter?: string;
}

export default function useGetOrders(params: UseGetOrdersParams){
  const { page, page_size, filter } = params;
  
  return useQuery<OrdersResponse>({
    queryKey:['orders', page, page_size, filter],
    queryFn:()=>getOrders({ page, page_size, filter, status:filter as ExtendedOrderStatus })
  });
}