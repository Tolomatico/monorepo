import { CreateOrder, Pagination, UpdateOrder } from '@myorg/shared-types';
import { PrismaClient } from '@prisma/client';

export class OrderService{

  constructor(private readonly prisma: PrismaClient){}


  async updateOrder(id: string, order: UpdateOrder){

    return await this.prisma.order.update({
      where: { id },
      data: order
    });
  }
  async getOrders(pagination:Pagination){
    const { page=1, page_size=10, status='all' }=pagination; 

    const whereClause = status !== 'all' ? { status } : undefined;

    const  [totalData,orders] =await Promise.all([
      this.prisma.order.count({ where:whereClause }),
      this.prisma.order.findMany({
        skip:(page-1)*page_size,
        take:page_size,
        where: whereClause,
        orderBy:{ created_at: 'desc' } 
      })
    ]);

    return {
      orders,
      meta:{
        nextPage:page+1 > Math.ceil(totalData/page_size) ? null : page+1,
        prevPage: page-1 > 0 ? page-1 : null,
        currentPage:page,
        totalPages:Math.ceil(totalData/page_size),
        totalItems:totalData
      }
    };
  };
    
  async createOrder(order:CreateOrder){

    const { customer_name, item, quantity, status }=order;
    const newOrder=await this.prisma.order.create({
      data:{
        customer_name,
        item,
        quantity,
        status
      }
    });
    return newOrder;
  }

  async deleteOrder(id: string){
    return await this.prisma.order.delete({
      where: { id }
    });
  }

  async getOrder(id: string){
    const order = await this.prisma.order.findUnique({
      where: { id }
    });
    if (!order) {
      throw new Error('Orden no encontrada');
    }
    return order;
  }
}