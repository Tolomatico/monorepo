import { isAxiosError } from 'axios';
import { api } from '../api/axios';
import { Order } from '@myorg/shared-types';


export const getOrder=async(id:string):Promise<Order>=>{
  try {
    const { data }=await api.get<Order>(`/orders/${id}`);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response?.status === 404){
      throw new Error('Orden no encontrada');
    }
    if(isAxiosError(error) && error.response?.data.errors){
      throw new Error(error.response?.data.errors);
    }
    throw new Error('Error al obtener la orden desde el servidor');
  }
};

