import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma.module.js';
import { ProjectsModule } from './projects/projects.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Робить ConfigService доступним у всіх модулях без повторного імпорту
    }),
    ProjectsModule,
    PrismaModule,
  ],
})
export class AppModule {}