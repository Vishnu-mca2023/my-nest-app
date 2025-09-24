// import { ValidationPipe } from '@nestjs/common';
// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);

//   // Enable validation globally
//   app.useGlobalPipes(
//     new ValidationPipe({
//       whitelist: true, // remove extra fields not in DTO
//       forbidNonWhitelisted: true, // throw error if unknown field comes
//       transform: true, // auto-transform data types
//     }),
//   );

//   await app.listen(3000);
// }
// bootstrap();

import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable global validation pipe
app.useGlobalPipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true, // ❌ THIS CAUSES YOUR ERROR
  transform: true,
}));


  await app.listen(3000);
}
bootstrap();
