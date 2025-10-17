import { Model } from 'mongoose';
import { Cart, CartDocument } from './cart.schema';
import { ProductsService } from '../products/products.service';
export declare class CartService {
    private readonly cartModel;
    private readonly productsService;
    constructor(cartModel: Model<CartDocument>, productsService: ProductsService);
    getOrCreateCart(userId: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    getCart(userId: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    addItem(userId: string, productId: string, quantity: number): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    removeItem(userId: string, productId: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    clear(userId: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    totals(userId: string): Promise<{
        items: import("./cart.schema").CartItem[];
        subtotal: number;
        total: number;
    }>;
}
