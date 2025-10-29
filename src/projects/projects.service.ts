import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from './project.entity';
import { Repository } from 'typeorm';
import { CreateProjectDto } from './dto/create-project.dto';
import { User } from 'src/users/user.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  async getAllProjects(): Promise<Project[]> {
    let [projects, total] = await this.projectRepository.findAndCount({
      skip: (page - 1) * limit, // offset
      take: limit, // number of items
      order: { createdAt: 'DESC' },
      relations: ['createdBy'], // include user info
    });
    console.log(projects);

    return projects;
  }

  async createProject(createProjectDto: CreateProjectDto, user: any) {
    let project = await this.projectRepository.create({
      ...createProjectDto,
      createdBy: user,
    });
    this.projectRepository.save(project);

    return 'Project created successfuly';
  }

  async getProjectById(projectId: string): Promise<Project | null> {
    let project = this.projectRepository.findOneBy({ id: projectId });
    return project;
  }

  async deleteProject(projectId: string): Promise<Project | null | string> {
    let project = await this.projectRepository.findOneBy({ id: projectId });
    if (!project) return 'Project not found';

    await this.projectRepository.remove(project);
    return project;
  }
}
