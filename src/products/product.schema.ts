import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

export enum ProductCategory {
  ELECTRONICS = 'Electronics',
  CLOTHING = 'Clothing',
  BOOKS = 'Books',
  FURNITURE = 'Furniture',
}

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  // Either standard category OR customCategory
  @Prop({ enum: ProductCategory, required: false })
  category?: ProductCategory;

  @Prop({ required: false })
  customCategory?: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
