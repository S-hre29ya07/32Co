import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './orders.schema';
import { CartService } from '../cart/cart.service';
import { ProductsService } from '../products/products.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<OrderDocument>,
    private readonly cartService: CartService,
    private readonly productsService: ProductsService,
  ) {}

  async placeOrder(userId: string) {
    const cart = await this.cartService.getCart(userId);
    if (cart.items.length === 0) throw new BadRequestException('Cart is empty');

    // Validate stock and compute totals
    let totalPrice = 0;
    const orderItems = [] as any[];
    for (const item of cart.items) {
      const product = await this.productsService.findOne(String(item.productId));
      if (product.stockQuantity < item.quantity)
        throw new BadRequestException(`Insufficient stock for product ${product.name}`);
      totalPrice += product.price * item.quantity;
      orderItems.push({
        productId: item.productId,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    // Deduct stock
    for (const item of cart.items) {
      const product = await this.productsService.findOne(String(item.productId));
      await this.productsService.update(String(item.productId), {
        stockQuantity: Math.max(0, product.stockQuantity - item.quantity),
      } as any);
    }

    const order = await new this.orderModel({ userId, items: orderItems, totalPrice }).save();

    // Clear cart after placing order
    await this.cartService.clear(userId);

    return order;
  }

  async findMyOrders(userId: string) {
    return this.orderModel.find({ userId }).sort({ createdAt: -1 }).exec();
  }

  async findAll() {
    return this.orderModel.find().sort({ createdAt: -1 }).exec();
  }
}
