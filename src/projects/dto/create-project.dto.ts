import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ProjectTract } from '../project.entity';

export class CreateProjectDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsEnum(ProjectTract, { message: 'track must be AI or DATA or WEB' })
  track: string;
}
