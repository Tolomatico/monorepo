import { Order } from '@myorg/shared-types';
import OrderForm from '../order/OrderForm';


interface Props{
open:boolean 
onClose:()=>void
updateOrder:Order | null
isUpdating:boolean
}
export default function OrderModal({ open,onClose,updateOrder,isUpdating }:Props) {

  return (
    <div >
    
      <input
        type="checkbox"
        id="my_modal"
        className="modal-toggle"
        checked={open}
        readOnly
      />
   
      <div className={`modal ${open ? 'modal-open' : ''}`} role="dialog">
        <div className="modal-box">
          <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          <h3 className="font-bold text-lg text-center">{isUpdating ? 'Actualizar orden' : 'Crear orden'}</h3>
          <OrderForm updateOrder={updateOrder} isUpdating={isUpdating} setOpen={onClose} />
        </div>
        <div className="modal-backdrop" onClick={onClose}></div>
      </div>
    </div>
  );
}
