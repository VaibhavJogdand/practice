import {
  Body,
  Controller,
  Delete,
  Get,
  Injectable,
  NotFoundException,
  Param,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { Repository } from 'typeorm';
import { User } from 'src/users/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Controller('projects')
export class ProjectsController {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private projectService: ProjectsService,
  ) {}

  @UseGuards(AuthGuard)
  @Get()
  async get() {
    return this.projectService.getAllProjects();
  }

  @UseGuards(AuthGuard)
  @Post()
  async createProject(
    @Request() request: any,
    @Body() createProjectDto: CreateProjectDto,
  ) {
    const userId = request.user;

    let user = await this.userRepository.findOne({
      where: { email: userId.email },
    });

    console.log(user);

    if (!user) throw new NotFoundException('user not found');

    return this.projectService.createProject(createProjectDto, user);
  }

  @Get('/:id')
  async getProject(@Param('id') id: string) {
    return this.projectService.getProjectById(id);
  }

  @Delete('/:id')
  async removeProject(@Param('id') id: string) {
    return this.projectService.deleteProject(id);
  }
}
