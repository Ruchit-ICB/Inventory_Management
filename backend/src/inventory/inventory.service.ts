import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AiService } from '../ai/ai.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService, private aiService: AiService) {}

  async findAll() {
    return this.prisma.component.findMany();
  }

  async findOne(id: string) {
    const item = await this.prisma.component.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Component not found');
    return item;
  }

  async create(data: Prisma.ComponentCreateInput) {
    return this.prisma.component.create({ data });
  }

  async calculateWeeklyUsage(componentId: string) {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const transactions = await this.prisma.transaction.findMany({
      where: {
        componentId,
        type: 'REMOVE',
        timestamp: { gte: oneWeekAgo },
      },
    });
    return transactions.reduce((acc, curr) => acc + curr.quantity, 0);
  }

  async analyze(id: string) {
    const item = await this.findOne(id);
    const usage = await this.calculateWeeklyUsage(id);
    return this.aiService.analyzeInventory(item.name, item.stockQuantity, usage, item.leadTimeDays);
  }
}
