import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProjectsDto } from "../dto/CreateProjectsDto.js";
import { UpdateProjectDto } from "../dto/UpdateProjectsDto.js";
import { Project } from "../types/projects.types.js";

@Injectable()
export class ProjectsService {
  private readonly projects: Project[] = [];

  getAll(): Project[] {
    return this.projects;
  }

  getById(id: string): Project {
    const project = this.projects.find((project) => project.id === id);

    if (!project) {
      throw new NotFoundException(`Project with ID: ${id} not found`);
    }

    return project;
  }

  create(dto: CreateProjectsDto): Project {
    const project: Project = {
      id: crypto.randomUUID(),
      name: dto.name,
      description: dto.description,
    };

    this.projects.push(project);

    return project;
  }

  update(id: string, dto: UpdateProjectDto): Project {
    const project = this.getById(id);

    return Object.assign(project, dto);
  }

  delete(id: string): void {
    const projectIndex = this.projects.findIndex(
      (project) => project.id === id,
    );

    if (projectIndex === -1) {
      throw new NotFoundException(`Project with ID: ${id} not found`);
    }

    this.projects.splice(projectIndex, 1);
  }
}