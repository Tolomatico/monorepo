import { ChangeEvent } from 'react';

interface Props{
    handleFilterChange: (e: ChangeEvent<{ value: string }>) => void;
    handlePageSizeChange: (e: ChangeEvent<{ value: string }>) => void;
    filter?: string;
    pageSize?: number;
}
const Filters = ({ handleFilterChange, handlePageSizeChange, filter, pageSize }:Props) => {


  return (
    <div className='flex items-center gap-2'>
      <span>Filtrar por: </span>
      <select name="filter" id="filter" value={filter} onChange={handleFilterChange}>
        <option value="all">Todas</option>
        <option value="pending">Pendientes</option>
        <option value="completed">Completadas</option>
        <option value="cancelled">Canceladas</option>
      </select>
      <div className='flex items-center gap-2'>
            Mostrar de a: 
        <select name="pageSize" id="pageSize" value={pageSize} onChange={handlePageSizeChange}>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="20">20</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;