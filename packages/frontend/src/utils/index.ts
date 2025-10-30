export const dictionaryColors:Record<string,string>={
  'pending': 'bg-yellow-500',
  'completed': 'bg-green-500',
  'cancelled': 'bg-red-500'
};
export const dictionaryStatus:Record<string,string>={
  'pending': 'Pendiente',
  'completed': 'Completado',
  'cancelled': 'Cancelado'
};
export const getStatusColor = (status: string) => {
  return dictionaryColors[status] || '#6b7280';
};

export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};