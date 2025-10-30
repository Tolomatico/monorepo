import { isAxiosError } from 'axios';
import { api } from '../api/axios';
import {  OrdersResponse, Pagination } from '@myorg/shared-types';


interface GetOrdersParams extends Pagination {
  filter?: string;
}

export const getOrders=async(params: GetOrdersParams):Promise<OrdersResponse>=>{
  const { page, page_size, filter } = params;
  try {
    const queryParams = new window.URLSearchParams();
    queryParams.set('page', page.toString());
    queryParams.set('page_size', page_size.toString());
    if (filter && filter !== 'all') {
      queryParams.set('status', filter);
    }
    const { data }=await api.get<OrdersResponse>(`/orders?${queryParams.toString()}`);
   
    return { orders:data.orders,meta:data.meta };
  } catch (error) {
    if(isAxiosError(error) && error.response?.data.errors){
      throw new Error(error.response?.data.errors);
    }
    throw new Error('Error al obtener las órdenes desde el servidor');
  }
};
