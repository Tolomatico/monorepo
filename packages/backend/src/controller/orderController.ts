import { Request, Response } from 'express';
import { OrderService } from '../services/orderService';


export class OrderController{

  constructor(private readonly orderService:OrderService){}

  updateOrder = async (req: Request, res: Response) => {
    try {
      await this.orderService.updateOrder(req.params.id, req.body);
      res.status(200).json({
        statusCode:200,
        message:'Orden actualizada correctamente'
      });
    } catch (error) {
      return res.status(500).json({
        statusCode:500,
        message:'Error interno del servidor',
        error
      });
    }
  };

  getOrders = async (req: Request, res: Response) => {
    try {
      const orders = await this.orderService.getOrders(req.pagination);
      res.json(orders);
    } catch (error) {  
      return res.status(500).json({
        statusCode:500,
        message:'Error interno del servidor',
        error
      });
    }
  };
  createOrder = async (req: Request, res: Response) => {


    try {
      await this.orderService.createOrder(req.body);
      res.status(201).json({
        statusCode:201,
        message:'Orden creada correctamente'
      });
    } catch (error) {
    
      return res.status(500).json({
        statusCode:500,
        message:'Error interno del servidor',
        error
      });
    }
  };

  deleteOrder = async (req: Request, res: Response) => {
    try {
      await this.orderService.deleteOrder(req.params.id);
      res.status(200).json({
        statusCode:200,
        message:'Orden eliminada correctamente'
      });
    } catch (error) {
      return res.status(500).json({
        statusCode:500,
        message:'Error interno del servidor',
        error
      });
    }
  };

  getOrder = async (req: Request, res: Response) => {
    try {
      const order = await this.orderService.getOrder(req.params.id);
      res.json(order);
    } catch (error) {
      return res.status(500).json({
        statusCode:500,
        message:'Error interno del servidor',
        error
      });
    }
  };
}