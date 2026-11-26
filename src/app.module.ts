import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { APP_FILTER } from '@nestjs/core';
import { PrismaClientExceptionFilter } from './prisma-client-exception-filter.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Робить ConfigService доступним у всіх модулях без повторного імпорту
    }),
    ProjectsModule,
    PrismaModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: PrismaClientExceptionFilter
    }
  ]
})
export class AppModule {}