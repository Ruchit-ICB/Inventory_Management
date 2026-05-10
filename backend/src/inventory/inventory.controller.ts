import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { Prisma } from '@prisma/client';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  findAll() {
    return this.inventoryService.findAll();
  }

  @Post()
  create(@Body() createComponentDto: Prisma.ComponentCreateInput) {
    return this.inventoryService.create(createComponentDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inventoryService.findOne(id);
  }

  @Get(':id/analysis')
  async getAnalysis(@Param('id') id: string) {
    const recommendation = await this.inventoryService.analyze(id);
    return { data: recommendation };
  }
}
