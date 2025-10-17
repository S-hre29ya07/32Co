import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cart, CartDocument } from './cart.schema';
import { ProductsService } from '../products/products.service';

@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart.name)
    private readonly cartModel: Model<CartDocument>,
    private readonly productsService: ProductsService,
  ) {}

  async getOrCreateCart(userId: string) {
    let cart = await this.cartModel.findOne({ userId }).exec();
    if (!cart) cart = await new this.cartModel({ userId, items: [] }).save();
    return cart;
  }

  async getCart(userId: string) {
    return this.getOrCreateCart(userId);
  }

  async addItem(userId: string, productId: string, quantity: number) {
    if (quantity <= 0) throw new BadRequestException('Quantity must be > 0');
    const product = await this.productsService.findOne(productId);
    if (product.stockQuantity < quantity) throw new BadRequestException('Insufficient stock');

    const cart = await this.getOrCreateCart(userId);
    const existing = cart.items.find((i) => String(i.productId) === String(productId));
    if (existing) existing.quantity += quantity;
    else cart.items.push({ productId, quantity } as any);
    await cart.save();
    return cart;
  }

  async removeItem(userId: string, productId: string) {
    const cart = await this.getOrCreateCart(userId);
    const before = cart.items.length;
    cart.items = cart.items.filter((i) => String(i.productId) !== String(productId));
    if (cart.items.length === before) throw new NotFoundException('Item not found in cart');
    await cart.save();
    return cart;
  }

  async clear(userId: string) {
    const cart = await this.getOrCreateCart(userId);
    cart.items = [];
    await cart.save();
    return cart;
  }

  async totals(userId: string) {
    const cart = await this.getOrCreateCart(userId);
    let subtotal = 0;
    for (const item of cart.items) {
      const p = await this.productsService.findOne(String(item.productId));
      subtotal += p.price * item.quantity;
    }
    const total = subtotal; // extendable for taxes, shipping
    return { items: cart.items, subtotal, total };
  }
}
