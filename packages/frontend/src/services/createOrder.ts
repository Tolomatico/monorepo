import { isAxiosError } from 'axios';
import { api } from '../api/axios';
import { CreateOrder, SuccessResponse } from '@myorg/shared-types';


export const createOrder=async(order:CreateOrder)=>{
  
  try {
    const { data }=await api.post<SuccessResponse>('/orders',order);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response?.data.errors){
      throw new Error(error.response?.data.errors);
    }
    throw new Error('Error al  crear la órden');
  }
};
