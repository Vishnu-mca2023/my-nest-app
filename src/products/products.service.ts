// import { Injectable } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model } from 'mongoose';
// import { Product, ProductDocument } from './product.schema';
// import { CreateProductDto } from './create-product.dto';

// @Injectable()
// export class ProductsService {
//   constructor(@InjectModel(Product.name) private productModel: Model<ProductDocument>) {}

//   async create(createProductDto: CreateProductDto): Promise<Product> {
//     const createdProduct = new this.productModel(createProductDto);
//     return createdProduct.save(); // Saves to MongoDB
//   }

//   async findAll(): Promise<Product[]> {
//     return this.productModel.find().exec(); // Retrieves all products
//   }
// }


import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument, ProductCategory } from './product.schema';
import { CreateProductDto } from './create-product.dto';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private productModel: Model<ProductDocument>) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const createdProduct = new this.productModel(createProductDto);
    return createdProduct.save();
  }

  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  async findByCategory(category: ProductCategory): Promise<Product[]> {
    return this.productModel.find({ category }).exec();
  }
}

