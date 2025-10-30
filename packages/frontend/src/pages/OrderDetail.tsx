import { useParams,  useNavigate } from 'react-router';
import { ArrowLeft, Loader2 } from 'lucide-react';
import useGetOrder from '../hooks/useGetOrder';
import { dictionaryStatus, formatDate, getStatusColor } from '../utils';

export default function OrderDetail() {
  const { id = '' } = useParams<{ id: string }>();
  const { data: order, error, isLoading } = useGetOrder(id);
  const navigate = useNavigate();


  return (
    <div className='h-screen'>
      { error && <div className='text-red-500 text-4xl flex justify-center items-center h-full'>Error: {error.message}</div>}
      { isLoading && <div className='flex justify-center items-center h-full'><Loader2 className='w-20 h-20 animate-spin' /></div>}
      { order && <main className='h-screen mx-20 mt-10'>
        <button 
          onClick={() => navigate(-1)}
          className='flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900 transition-colors'
        >
          <ArrowLeft size={20} />
          Volver
        </button>

        <div className='bg-white rounded-lg shadow-lg p-8 max-w-3xl mx-auto'>
          <div className='border-b border-gray-200 pb-6 mb-6'>
            <h1 className='text-3xl font-bold text-gray-900 mb-2'>Detalles de la Orden</h1>
            <p className='text-sm text-gray-500'>ID: {order.id}</p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div className='space-y-4'>
              <div>
                <label className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>
                  Cliente
                </label>
                <p className='mt-1 text-lg font-semibold text-gray-900'>{order.customer_name}</p>
              </div>

              <div>
                <label className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>
                  Producto
                </label>
                <p className='mt-1 text-lg font-semibold text-gray-900'>{order.item}</p>
              </div>
            </div>

            <div className='space-y-4'>
              <div>
                <label className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>
                  Cantidad
                </label>
                <p className='mt-1 text-lg font-semibold text-gray-900'>{order.quantity}</p>
              </div>

              <div>
                <label className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>
                  Estado
                </label>
                <div className='mt-1'>
                  <span className={`inline-block ${getStatusColor(order.status as string)} text-white px-4 py-2 rounded-full font-semibold text-sm`}>
                    {dictionaryStatus[order.status as string]}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className='mt-8 pt-6 border-t border-gray-200'>
            <label className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>
              Fecha de Creación
            </label>
            <p className='mt-1 text-lg font-semibold text-gray-900'>
              {formatDate(order.created_at)}
            </p>
          </div>
        </div>
      </main>}
    </div>
  );
}
