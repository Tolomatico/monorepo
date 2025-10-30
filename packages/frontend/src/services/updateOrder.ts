import {  SuccessResponse, UpdateOrder } from '@myorg/shared-types';
import { isAxiosError } from 'axios';
import { api } from '../api/axios';

export const updateOrder=async(order:UpdateOrder)=>{
  try {
    const { data }=await api.put<SuccessResponse>(`/orders/${order.id}`,order);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response?.data.errors){
      throw new Error(error.response?.data.errors);
    }
    throw new Error('Error al actualizar la orden desde el servidor');
  }
};