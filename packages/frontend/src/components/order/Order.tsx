import { Order as OrderType } from '@myorg/shared-types';
import { EyeIcon, SquarePen, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { dictionaryStatus, getStatusColor } from '../../utils';


interface Props{
    order:OrderType;
    handleUpdateOrder: (order: OrderType) => void;
    deleteOrder: (id: string) => void;
}
export default function Order({ order, handleUpdateOrder, deleteOrder }:Props) {

  return (
    <tr key={order.id}>
      <td></td>
      <td><p className='font-bold text-gray-500'> {order.customer_name}</p></td>
      <td><p className='font-bold text-gray-500'> {order.item}</p></td>
      <td><p className='font-bold text-gray-500'> {order.quantity}</p></td>
      <td><p className={`${getStatusColor(order.status as string)} w-fit rounded-2xl p-1 text-white`}>{dictionaryStatus[order.status as string]}</p></td>
      <td>{new Date(order.created_at).toLocaleDateString()}</td>
      <td >
        <div className='flex gap-2 items-center'>
          <Link to={`/order/${order.id}`} className='text-blue-500 cursor-pointer hover:text-blue-300'><EyeIcon className='w-4 h-4' /></Link>
          <button ><SquarePen onClick={()=>handleUpdateOrder(order)} className='w-4 h-4 text-blue-500 cursor-pointer hover:text-blue-300' /></button>
          <button><Trash2 onClick={()=>deleteOrder(order.id)} className='w-4 h-4 text-red-500 cursor-pointer hover:text-red-300' /></button>
        </div>
             
      </td>
    </tr>
  );
}
