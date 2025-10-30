import { BrowserRouter, Route, Routes } from 'react-router';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
const queryClient=new QueryClient();
export const Router=()=>{

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Toaster />
        <Routes>
          <Route path="/" element={<Orders />} />
          <Route path="/order/:id" element={<OrderDetail />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};