import { NextFunction,Response,Request } from 'express';
import { Pagination, paginationSchema, ExtendedOrderStatus } from '@myorg/shared-types';

declare global {
  namespace Express {
    interface Request {
      pagination: Pagination;
    }
  }
}

export const paginationValidate=async(req:Request,res:Response,next:NextFunction)=>{
  const { page,page_size,status }=req.query;
  
  const result=paginationSchema.safeParse({ 
    page:Number(page) ,
    page_size:Number(page_size),
    status:(status || ExtendedOrderStatus.all) as ExtendedOrderStatus 
  });
  if(!result.success){
    const errors=result.error.issues.reduce((acc,issue)=>{
      acc[issue.path.join('.')] = issue.message;
      return acc;
    },{} as Record<string,string>);

    return res.status(400).json({ errors });

  }

  req.pagination = result.data;
  next();
};