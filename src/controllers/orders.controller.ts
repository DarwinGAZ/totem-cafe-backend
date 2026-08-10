import { RequestHandler } from "express";
import {
    createOrderItemSchema,
    createOrderSchema,
    listOrdersSchema,
    orderIdSchema,
} from "../validators/orders.validator";
import * as orderService from "../services/orders.service";
import { AppError } from "../utils/apperror";

export const createOrder: RequestHandler = async (req, res) => {
    const data = createOrderSchema.parse(req.body);
    const order = await orderService.createOrder(data);

    res.status(201).json({ error: null, data: order });
};

export const listOrders: RequestHandler = async (req, res) => {
    const { offset, limit } = listOrdersSchema.parse(req.query);
    const ordersList = await orderService.listOrders(offset, limit);
    res.status(200).json({ error: null, data: ordersList });
};

export const updateOrder: RequestHandler = async (req, res) => {
    const { id } = orderIdSchema.parse(req.params);
    const data = createOrderItemSchema.parse(req.body);

    const updatedOrder = await orderService.updateOrder(id, data);

    if (!updatedOrder) throw new AppError("Pedido não encontrado", 404);

    res.status(200).json({ error: null, data: updatedOrder });
};

export const deleteOrder: RequestHandler = async (req, res) => {
    const { id } = orderIdSchema.parse(req.params);

    const deletedOrder = await orderService.deleteOrder(id);

    if (!deletedOrder) throw new AppError("Pedido não encontrado", 404);

    res.status(200).json({ error: null, data: deletedOrder });
};

export const getOrderById: RequestHandler = async (req, res) => {
    const { id } = orderIdSchema.parse(req.params);
    const order = await orderService.getOrderById(id);

    if (!order) throw new AppError("Pedido nao encontrado", 404);

    res.status(200).json({ error: null, data: order });
};
