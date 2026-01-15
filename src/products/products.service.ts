// src/products/products.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private productModel: Model<Product>,
  ) {}

  // ✅ SEARCH + GET ALL
  async search(filters: {
    keyword?: string;
    minPrice?: number;
    maxPrice?: number;
    color?: string;
    sort?: 'asc' | 'desc';
  }): Promise<Product[]> {
    const query: any = {};

    // 🔍 ค้นจากชื่อ
    if (filters.keyword) {
      query.name = { $regex: filters.keyword, $options: 'i' };
    }

    // 💰 ช่วงราคา
    if (filters.minPrice || filters.maxPrice) {
      query.price = {};
      if (filters.minPrice)
        query.price.$gte = Number(filters.minPrice);
      if (filters.maxPrice)
        query.price.$lte = Number(filters.maxPrice);
    }

    // 🎨 สี
    if (filters.color) {
      query.colors = filters.color;
    }

    // 🔃 เรียงราคา
    const sortOption =
      filters.sort === 'asc' ? { price: 1 as const } : { price: -1 as const };

    return this.productModel.find(query).sort(sortOption).exec();
  }

  // --- CREATE ---
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const createdProduct = new this.productModel(createProductDto);
    return createdProduct.save();
  }

  // --- READ ONE ---
  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  // --- UPDATE ---
  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const updatedProduct = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .exec();

    if (!updatedProduct) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return updatedProduct;
  }

  // --- DELETE ---
  async remove(id: string): Promise<Product> {
    const deletedProduct = await this.productModel
      .findByIdAndDelete(id)
      .exec();

    if (!deletedProduct) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return deletedProduct;
  }
}
