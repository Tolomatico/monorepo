import { useState } from 'react';
import { Loader2, PlusIcon } from 'lucide-react';
import useGetOrders from '../hooks/useGetOrders';
import { useSearchParams } from 'react-router';
import { useFilters } from '../hooks/useFilters';
import { ExtendedOrderStatus, Order } from '@myorg/shared-types';
import { Header, Filters, OrdersTable, Pagination, OrderModal } from '../components';



function Orders() {
  const [searchParams] = useSearchParams();
  const [open,setOpen]=useState(false);
  const [updateOrder,setUpdateOrder]=useState<Order | null>(null);
  const [isUpdating,setIsUpdating]=useState(false);


  const page=Number(searchParams.get('page') || '1');
  const { handleFilterChange, handlePageSizeChange, filter, pageSize } = useFilters();
  const pagination={ page:Number(page), page_size:Number(pageSize) };

  const { data,error,isLoading  }=useGetOrders({ ...pagination, filter, status:filter as ExtendedOrderStatus });
  const handleUpdateOrder=(order:Order)=>{
    setUpdateOrder(order);
    setIsUpdating(true);
    setOpen(true);
  };

  const handleCloseModal=()=>{
    setOpen(false);
  };

  const handleOpenModal=()=>{
    setUpdateOrder(null);
    setIsUpdating(false);
    setOpen(true);
  };

  return (
    <div > 
      <Header/>
      <main className='h-screen mx-20 mt-10'>
        <div className="flex justify-end">
       
          <button 
            onClick={handleOpenModal}
            className="flex w-fit items-center gap-2  justify-end bg-green-500 text-white p-2 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-green-300"
          >
            <PlusIcon className='w-4 h-4' />          
            Crear orden
          </button>
       
        </div>
        <div className='flex justify-between items-center'>
          <div>
            <h2 className='text-2xl font-bold mt-10'>Órdenes</h2>
            <span className='text-sm text-gray-500'>Total de órdenes: {data?.meta?.totalItems}</span>
          </div>
         
          <Filters handleFilterChange={handleFilterChange} handlePageSizeChange={handlePageSizeChange} filter={filter} pageSize={pageSize} />
        </div>
        { error && <div className='text-red-500'>Error: {error.message}</div> }
        { isLoading && <div className='flex justify-center items-center h-full'><Loader2 className='w-20 h-20 animate-spin' /></div>}
        { !isLoading && !error && <OrdersTable handleUpdateOrder={handleUpdateOrder} orders={data?.orders || []} /> }
        { data?.meta && data.orders.length > 0 && <Pagination meta={data.meta} pageSize={pageSize}/> }
      </main>
      
      <OrderModal updateOrder={updateOrder} isUpdating={isUpdating} open={open} onClose={handleCloseModal} />
    </div>
  );
}

export default Orders;
