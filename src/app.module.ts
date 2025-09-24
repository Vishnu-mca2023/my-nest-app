import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://vishnu:vishnu2531@cluster0.5iwwd.mongodb.net/nextjs'),
    UsersModule,
    AuthModule,
    ProductsModule,
     CategoriesModule // <--- Make sure this is here
  ],
})
export class AppModule {}
