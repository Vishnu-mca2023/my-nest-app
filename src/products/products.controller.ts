
import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateProductDto } from './create-product.dto';
import { Product, ProductCategory } from './product.schema';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll(): Promise<Product[]> {
    return this.productsService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() productDto: CreateProductDto): Promise<Product> {
    return this.productsService.create(productDto);
  }

  // New route: get products by category
  @UseGuards(JwtAuthGuard)
  @Get('category/:category')
  async getByCategory(@Param('category') category: ProductCategory): Promise<Product[]> {
    return this.productsService.findByCategory(category);
  }
}
