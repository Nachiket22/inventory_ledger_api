/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from '../prisma/prisma.module';
import { InventoryModule } from '../src/inventory/inventory.module'
import { ProductsModule } from './products/products.module';
import { WarehousesModule } from './warehouses/warehouses.module';

@Module({
  imports: [PrismaModule, InventoryModule, ProductsModule, WarehousesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
