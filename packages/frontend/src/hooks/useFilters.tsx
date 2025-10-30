import { ExtendedOrderStatus } from '@myorg/shared-types';
import { ChangeEvent, useState } from 'react';
import { useNavigate } from 'react-router';

export const useFilters = () => {
  const navigate = useNavigate();

  const [filter,setFilter]=useState<ExtendedOrderStatus>(ExtendedOrderStatus.all);
  const [pageSize,setPageSize]=useState<number>(10);


  const handleFilterChange = (e: ChangeEvent<{ value: string }>) => {
    const newFilter = e.target.value as ExtendedOrderStatus;
    setFilter(newFilter);
    navigate(`?page=1&page_size=${pageSize}`, { replace: true });
  };

  const handlePageSizeChange = (e: ChangeEvent<{ value: string }>) => {
    const newPageSize = Number(e.target.value);
    setPageSize(newPageSize);
    navigate(`?page=1&page_size=${newPageSize}`, { replace: true });
  };

  return {
    handleFilterChange,
    handlePageSizeChange,
    filter,
    setFilter,
    pageSize,
    setPageSize
  };
};