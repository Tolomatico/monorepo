import { SuccessResponse } from '@myorg/shared-types';
import { api } from '../api/axios';
import { isAxiosError } from 'axios';

export const deleteOrder=async(id:string)=>{
  try {
    const { data }=await api.delete<SuccessResponse>(`/orders/${id}`);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response?.data.errors){
      throw new Error(error.response?.data.errors);
    }
    throw new Error('Error al eliminar la orden desde el servidor');
  }
};