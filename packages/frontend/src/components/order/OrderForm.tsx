import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { CreateOrder, createOrderSchema, Order, OrderStatus, SuccessResponse, UpdateOrder, updateOrderSchema } from '@myorg/shared-types';
import { zodResolver } from '@hookform/resolvers/zod';
import useCreateOrder from '../../hooks/useCreateOrder';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import useUpdateOrder from '../../hooks/useUpdateOrder';
import ErrorMessage from '../ui/ErrorMessage';

interface Props{
  setOpen: (open: boolean) => void;
  updateOrder: Order | null;
  isUpdating: boolean;
}
export default function OrderForm({ updateOrder,isUpdating, setOpen }:Props) {
  const { mutate,isPending } = useCreateOrder();
  const { mutate: mutateUpdate,isPending: isPendingUpdate } = useUpdateOrder();
  const queryClient=useQueryClient();
  
  const statusOptions = [
    { value: 'pending', label: 'Pendiente' },
    { value: 'completed', label: 'Completado' },
    { value: 'cancelled', label: 'Cancelado' }
  ];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<CreateOrder | UpdateOrder>({
    resolver:zodResolver(isUpdating ? updateOrderSchema : createOrderSchema),
    defaultValues: isUpdating && updateOrder ? {
      id: updateOrder.id,
      customer_name: updateOrder.customer_name,
      item: updateOrder.item,
      quantity: updateOrder.quantity,
      status: updateOrder.status as OrderStatus
    } : undefined
  });

  useEffect(() => {
    if (isUpdating && updateOrder) {
      reset({
        id: updateOrder.id,
        customer_name: updateOrder.customer_name,
        item: updateOrder.item,
        quantity: updateOrder.quantity,
        status: updateOrder.status as OrderStatus
      });
    } else if (!isUpdating) {
      reset({
        customer_name: '',
        item: '',
        quantity: 1,
        status: OrderStatus.pending
      });
    }
  }, [isUpdating, updateOrder, reset]);

  const onUpdate = async(formData: CreateOrder | UpdateOrder) => {
    await  mutateUpdate(formData as UpdateOrder,{
      onSuccess:(data:SuccessResponse)=>{
        queryClient.invalidateQueries({ queryKey: ['orders'] });
        toast.success(data.message);
        setOpen(false);
        reset();
      },
      onError:(error)=>{
        toast.error(error.message);
      }
    });
  };
  const onSubmit = async(formData: CreateOrder) => {
    
    await mutate(formData as CreateOrder,{
      onSuccess:(data:SuccessResponse)=>{
        queryClient.invalidateQueries({ queryKey: ['orders'] });
        toast.success(data.message);
        setOpen(false);
        reset();
      },
      onError:(error)=>{
        toast.error(error.message);
      }
    });
  };
  return (
   
    <form className="space-y-3" onSubmit={ isUpdating ? handleSubmit(onUpdate) : handleSubmit(onSubmit)}>
      <div className="space-y-2">
        {isUpdating && <input type="hidden" id="id" defaultValue={updateOrder?.id} {...register('id')}  />}
        <label htmlFor="customer_name" className="block text-sm font-semibold text-gray-700">
            Nombre del Cliente
        </label>
        <input 
          type="text" 
          id="customer_name" 
          defaultValue={updateOrder?.customer_name}
          {...register('customer_name')}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 hover:shadow-md placeholder-gray-400" 
          placeholder="Ingresa el nombre del cliente"
        />
      
      </div>
      {errors.customer_name && <ErrorMessage>{errors.customer_name.message}</ErrorMessage>}
      <div className="space-y-2">
        <label htmlFor="item" className="block text-sm font-semibold text-gray-700">
            Producto
        </label>
        <input 
          type="text" 
          id="item" 
          defaultValue={updateOrder?.item}
          {...register('item')}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 hover:shadow-md placeholder-gray-400" 
          placeholder="Ingresa el nombre del producto"
        />
     
      </div>
      {errors.item && <ErrorMessage>{errors.item.message}</ErrorMessage>}
      <div className="space-y-2">
        <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700">
            Cantidad
        </label>
        <input 
          type="number" 
          id="quantity" 
          defaultValue={updateOrder?.quantity}
          {...register('quantity',{ valueAsNumber: true })}
          min="1"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 hover:shadow-md placeholder-gray-400" 
          placeholder="Ingresa la cantidad"
        />
       
      </div>
      {errors.quantity && <ErrorMessage>{errors.quantity.message}</ErrorMessage>}
      <div className="space-y-2">
        <label htmlFor="status" className="block text-sm font-semibold text-gray-700">
            Estado
        </label>
        <select 
          id="status" 
          defaultValue={updateOrder?.status}
          {...register('status')}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 hover:shadow-md bg-white cursor-pointer"
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
     
      </div>
      {errors.status && <ErrorMessage>{errors.status.message}</ErrorMessage>}
    
    
      <button 
        type="submit" 
        className="w-full mt-8 cursor-pointer bg-linear-to-r from-green-500 to-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:from-green-600 hover:to-green-700 hover:shadow-xl hover:scale-[1.02] transform transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-200 active:scale-[0.98]"
      >
        <span className="flex items-center justify-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          {!isUpdating ? <span>{ isPending ? 'Creando...' : 'Crear Orden'}</span> : <span>{ isPendingUpdate ? 'Actualizando...' : 'Actualizar Orden'}</span>}
        
        </span>
      </button>
    </form>
  );
}
