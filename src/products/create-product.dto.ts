import { IsString, IsNumber, IsEnum } from 'class-validator';
import { ProductCategory } from './product.schema';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsEnum(ProductCategory)
  category: ProductCategory;
}
