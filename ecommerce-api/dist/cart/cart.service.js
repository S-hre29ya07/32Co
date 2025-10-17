"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const cart_schema_1 = require("./cart.schema");
const products_service_1 = require("../products/products.service");
let CartService = class CartService {
    constructor(cartModel, productsService) {
        this.cartModel = cartModel;
        this.productsService = productsService;
    }
    async getOrCreateCart(userId) {
        let cart = await this.cartModel.findOne({ userId }).exec();
        if (!cart)
            cart = await new this.cartModel({ userId, items: [] }).save();
        return cart;
    }
    async getCart(userId) {
        return this.getOrCreateCart(userId);
    }
    async addItem(userId, productId, quantity) {
        if (quantity <= 0)
            throw new common_1.BadRequestException('Quantity must be > 0');
        const product = await this.productsService.findOne(productId);
        if (product.stockQuantity < quantity)
            throw new common_1.BadRequestException('Insufficient stock');
        const cart = await this.getOrCreateCart(userId);
        const existing = cart.items.find((i) => String(i.productId) === String(productId));
        if (existing)
            existing.quantity += quantity;
        else
            cart.items.push({ productId, quantity });
        await cart.save();
        return cart;
    }
    async removeItem(userId, productId) {
        const cart = await this.getOrCreateCart(userId);
        const before = cart.items.length;
        cart.items = cart.items.filter((i) => String(i.productId) !== String(productId));
        if (cart.items.length === before)
            throw new common_1.NotFoundException('Item not found in cart');
        await cart.save();
        return cart;
    }
    async clear(userId) {
        const cart = await this.getOrCreateCart(userId);
        cart.items = [];
        await cart.save();
        return cart;
    }
    async totals(userId) {
        const cart = await this.getOrCreateCart(userId);
        let subtotal = 0;
        for (const item of cart.items) {
            const p = await this.productsService.findOne(String(item.productId));
            subtotal += p.price * item.quantity;
        }
        const total = subtotal;
        return { items: cart.items, subtotal, total };
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(cart_schema_1.Cart.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        products_service_1.ProductsService])
], CartService);
//# sourceMappingURL=cart.service.js.map