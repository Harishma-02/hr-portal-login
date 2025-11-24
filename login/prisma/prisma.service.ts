import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client/runtime/library';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  [x: string]: any;
  constructor() {
    super({
      datasourceUrl: process.env.DATABASE_URL!,
    });
  }

  async onModuleInit() {
    await this.$connect();
  }
}
