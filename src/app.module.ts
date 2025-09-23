import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://vishnu:vishnu2531@cluster0.5iwwd.mongodb.net/nextjs'),
    UsersModule,
    AuthModule,
    ProductsModule, // <--- Make sure this is here
  ],
})
export class AppModule {}
