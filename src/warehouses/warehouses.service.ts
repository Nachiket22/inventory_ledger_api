/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class WarehousesService {
  constructor(
    private  prisma: PrismaService, 
  ){}
  create(createWarehouseDto: CreateWarehouseDto) {
    return this.prisma.warehouse.create({
      data : createWarehouseDto
    })
  }

  findAll() {
    return `This action returns all warehouses`;
  }

  findOne(id: number) {
    return `This action returns a #${id} warehouse`;
  }

  update(id: number, updateWarehouseDto: UpdateWarehouseDto) {
    return `This action updates a #${id} warehouse`;
  }

  remove(id: string) {
    return this.prisma.warehouse.delete({
      where : {id}
    });
  }
}
