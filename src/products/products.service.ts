/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma : PrismaService,
  ){}
  async create(createProductDto: CreateProductDto) {
    return await this.prisma.product.create({
      data : createProductDto
    })
  }

  // 2. Find all products WITH their warehouse stock
async findAll() {
    return this.prisma.product.findMany({
      include: {
        balances: {
          include: {
            warehouse: true, // This shows WHERE the stock is
          },
        },
      },
    });
  }

  // 3. Find one product with full audit history (Ledger)
async  findOne(id: string) {
    const data =  await this.prisma.product.findUnique({
      where: { id },
      include: {
        balances: true,
        ledgerEntry: {
          orderBy: { createdAt: 'desc' },
          take: 10, // Just the latest 10 movements
        },
      },
    });
    return JSON.stringify(data);
  }

async remove(id:string){
  const data = await this.prisma.product.delete({
    where :{id}
  });
  return data;
}
}
