import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProjectsDto } from "../dto/CreateProjectsDto.js";
import { UpdateProjectDto } from "../dto/UpdateProjectsDto.js";
import { PrismaService } from '../prisma.service.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    return this.prisma.project.findMany();
  }

  async getById(id: string) {
    const project = await this.prisma.project.findUnique({
      where: {
        id: id,
      },
    });

    if (!project) {
      throw new NotFoundException(`Project with ID: ${id} not found`);
    }

    return project;
  }

  async create(dto: CreateProjectsDto) {
    return this.prisma.project.create({
      data: {
        name: dto.name,
        description: dto.description,
      },
    });
  }

  async update(id: string, dto: UpdateProjectDto) {
    return this.prisma.project.update({
      where: {
        id: id,
      },
      data: dto,
    });
  }

  async delete(id: string) {
    return this.prisma.project.delete({
      where: {
        id: id,
      },
    });
  }
}