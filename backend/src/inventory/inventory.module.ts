import { Module } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { InventoryController } from './inventory.controller';
import { PrismaService } from '../prisma/prisma.service';
import { AiService } from '../ai/ai.service';

@Module({
  controllers: [InventoryController],
  providers: [InventoryService, PrismaService, AiService],
})
export class InventoryModule {}
