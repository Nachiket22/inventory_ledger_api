/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async processSale(productId: string, warehouseId: string, quantity: number) {
    // We use $transaction to ensure all steps succeed or all fail together
    return await this.prisma.$transaction(async (tx) => {
      
      // 1. Find the current balance
      const balance = await tx.inventoryBalance.findUnique({
        where: {
          productId_warehouseId: { productId, warehouseId },
        },
      });

      // 2. Validation
      if (!balance || balance.quantity < quantity) {
        throw new BadRequestException('Insufficient stock in this warehouse');
      }

      // 3. Update Balance (using Optimistic Locking)
      const newBalance = await tx.inventoryBalance.update({
        where: { id: balance.id, version: balance.version },
        data: {
          quantity: { decrement: quantity },
          version: { increment: 1 },
        },
      });

      // 4. Create Audit Ledger
      await tx.stockLedger.create({
        data: {
          productId,
          changeAmount: -quantity,
          reason: 'SALE_ORDER',
        },
      });

      return newBalance;
    });
  }

  async addStock(productId: string, warehouseId: string, quantity: number) {
    const warehouseCapacity:any = await this.prisma.warehouse.findUnique({
      where : {id:warehouseId}
    });
    const currentStocks = await this.prisma.inventoryBalance.findMany({
      where : {warehouseId}
    });
    const totalUsedCapacity = currentStocks.reduce((acc, currValue) => {
      return acc +=currValue?.quantity
    },0);
  
    if(totalUsedCapacity+quantity > warehouseCapacity?.capacity){
      throw new Error(
    `Cannot add stock: capacity ${warehouseCapacity.capacity}, used ${totalUsedCapacity}, incoming ${quantity}`
  );
    }
  return await this.prisma.$transaction(async (tx) => {
    // 1. Upsert the Balance
    // If [productId + warehouseId] exists, increment quantity.
    // If not, create a new row.
    const balance = await tx.inventoryBalance.upsert({
      where: {
        productId_warehouseId: { productId, warehouseId },
      },
      update: {
        quantity: { increment: quantity },
        version: { increment: 1 },
      },
      create: {
        productId,
        warehouseId,
        quantity: quantity,
      },
    });

    // 2. Create the Ledger Entry (Audit Trail)
    await tx.stockLedger.create({
      data: {
        productId,
        changeAmount: quantity, // Positive number for stock-in
        reason: 'RESTOCK_SHIPMENT',
      },
    });

    return balance;
  });
}
}