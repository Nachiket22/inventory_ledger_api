import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
export class ProcessSaleDto {
 @IsNotEmpty()
 @IsString()
 productId: string;

 @IsNotEmpty()
 @IsString()
 warehouseId: string;
 
 @IsNotEmpty()
 @IsNumber()
 quantity: number
}
