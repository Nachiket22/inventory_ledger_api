import { Controller } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { Body, Post } from '@nestjs/common/decorators';
import { ProcessSaleDto } from './dto/inventory.dto';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}
  
  @Post('process/sale')
  async processSale(
    @Body() body : ProcessSaleDto
  ){
    const {productId, warehouseId, quantity} = body;
     const data = await this.inventoryService.processSale(productId, warehouseId, quantity);
     return data;
  }

  @Post('restock')
async restock(@Body() data: { productId: string; warehouseId: string; quantity: number }) {
  return this.inventoryService.addStock(data.productId, data.warehouseId, data.quantity);
}
}
