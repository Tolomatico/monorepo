import {  Order as OrderType } from '@myorg/shared-types';
import { useDeleteOrder } from '../../hooks/useDeleteOrder';
import Order from './Order';


interface Props{
    orders:OrderType[];
    handleUpdateOrder: (order: OrderType) => void;
}
export default function OrdersTable({ orders, handleUpdateOrder }:Props) {


  const { mutate: deleteOrder } = useDeleteOrder();


  return (
    <div className="overflow-x-auto">
      <table className="table">

        <thead>
          <tr>
            <th></th>
            <th>Nombre</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
  
          {
            orders.map((order)=>(
              <Order key={order.id} order={order} handleUpdateOrder={handleUpdateOrder} deleteOrder={deleteOrder} />
            ))
          }
          
          
          
        </tbody>
      </table>
    </div>
  );
}
