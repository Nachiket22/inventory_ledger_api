/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; // 1. Import this

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 2. Add this line to enable global validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,               // Removes any extra properties not in the DTO
    forbidNonWhitelisted: true,    // Throws an error if extra properties are sent
    transform: true,               // Automatically converts types (e.g., string to number)
  }));

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();