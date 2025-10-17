import { Model } from 'mongoose';
import { Order, OrderDocument } from './orders.schema';
import { CartService } from '../cart/cart.service';
import { ProductsService } from '../products/products.service';
export declare class OrdersService {
    private readonly orderModel;
    private readonly cartService;
    private readonly productsService;
    constructor(orderModel: Model<OrderDocument>, cartService: CartService, productsService: ProductsService);
    placeOrder(userId: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Order, {}, {}> & Order & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Order, {}, {}> & Order & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    findMyOrders(userId: string): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Order, {}, {}> & Order & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Order, {}, {}> & Order & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Order, {}, {}> & Order & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Order, {}, {}> & Order & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
}
