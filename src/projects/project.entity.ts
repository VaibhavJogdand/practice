import { IsEnum, IsOptional, Length, MaxLength } from 'class-validator';
import { User } from 'src/users/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

export enum ProjectTract {
  AI = 'AI',
  DATA = 'DATA',
  WEB = 'WEB',
}

@Entity()
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @Length(2, 80, { message: 'Name must be between 2 to 80 characters' })
  name: string;

  @Column()
  @IsOptional()
  @MaxLength(500, { message: 'Description must be upto 500 characters' })
  description?: string;

  @Column({ type: 'enum', enum: ProjectTract })
  @IsEnum(ProjectTract, { message: 'track must be AI or DATA or WEB' })
  track: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: User;

  @CreateDateColumn()
  createdAt: Date;
}
