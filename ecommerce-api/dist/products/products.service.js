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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const products_schema_1 = require("./products.schema");
let ProductsService = class ProductsService {
    constructor(productModel) {
        this.productModel = productModel;
    }
    async create(dto) {
        const created = new this.productModel(dto);
        return created.save();
    }
    async findAll(filter) {
        const { categoryId, minPrice, maxPrice } = filter;
        const page = Math.max(1, filter.page ?? 1);
        const limit = Math.min(100, Math.max(1, filter.limit ?? 10));
        const q = {};
        if (categoryId)
            q.categoryId = categoryId;
        if (minPrice != null || maxPrice != null)
            q.price = {};
        if (minPrice != null)
            q.price.$gte = minPrice;
        if (maxPrice != null)
            q.price.$lte = maxPrice;
        const [items, total] = await Promise.all([
            this.productModel
                .find(q)
                .skip((page - 1) * limit)
                .limit(limit)
                .sort({ createdAt: -1 })
                .exec(),
            this.productModel.countDocuments(q).exec(),
        ]);
        return { items, total, page, limit };
    }
    async findOne(id) {
        const p = await this.productModel.findById(id).exec();
        if (!p)
            throw new common_1.NotFoundException('Product not found');
        return p;
    }
    async update(id, dto) {
        const p = await this.productModel
            .findByIdAndUpdate(id, dto, { new: true })
            .exec();
        if (!p)
            throw new common_1.NotFoundException('Product not found');
        return p;
    }
    async remove(id) {
        const res = await this.productModel.findByIdAndDelete(id).exec();
        if (!res)
            throw new common_1.NotFoundException('Product not found');
        return { deleted: true };
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(products_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ProductsService);
//# sourceMappingURL=products.service.js.map