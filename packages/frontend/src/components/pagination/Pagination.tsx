import { Meta } from '@myorg/shared-types';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router';


interface Props{
    meta:Meta
    pageSize:number
}
export default function Pagination({ meta,pageSize }:Props) {

  const pages=Array.from({ length:meta.totalPages }).map((_,i)=>i+1);

  return (
    <div className='flex justify-center items-center gap-2 my-10 mb-6 '>
      <Link 
        to={meta.prevPage ? `?page=${meta.prevPage}&page_size=${pageSize}` : '#'}
        className={`flex items-center justify-center w-10 h-10 rounded-lg border transition-all duration-200 ${
          meta.prevPage 
            ? 'border-gray-300 bg-white text-gray-700 hover:bg-green-50 hover:border-green-400 hover:text-green-600 hover:scale-105 cursor-pointer' 
            : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed opacity-50'
        }`}
        onClick={(e) => !meta.prevPage && e.preventDefault()}
      >
        <ArrowLeftIcon size={18}  />
      </Link>
      
      <div className='flex items-center gap-1 mx-2'>
        {pages.map((page,i)=>(
          <Link 
            key={i} 
            className={`flex items-center justify-center min-w-[40px] h-10 px-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
              page === meta.currentPage 
                ? 'bg-linear-to-r from-green-500 to-green-600 text-white shadow-md shadow-green-200 scale-105' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-green-50 hover:border-green-400 hover:text-green-600 hover:scale-105'
            }`}
            to={`?page=${page}&page_size=${pageSize}`}
          >
            {page}
          </Link>
        ))}
      </div>
      
      <Link 
        to={meta.nextPage ? `?page=${meta.nextPage}&page_size=${pageSize}` : '#'}
        className={`flex items-center justify-center w-10 h-10 rounded-lg border transition-all duration-200 ${
          meta.nextPage 
            ? 'border-gray-300 bg-white text-gray-700 hover:bg-green-50 hover:border-green-400 hover:text-green-600 hover:scale-105 cursor-pointer' 
            : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed opacity-50'
        }`}
        onClick={(e) => !meta.nextPage && e.preventDefault()}
      >
        <ArrowRightIcon size={18} />
      </Link>
    </div>
  );
}
  