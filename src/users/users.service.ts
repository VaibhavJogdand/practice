import {
  HttpCode,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  private readonly users: CreateUserDto[] = [];

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  create(user: CreateUserDto): CreateUserDto[] {
    let newUser = this.userRepository.create(user);
    this.userRepository.save(newUser);

    this.users.push(user);
    return this.users;
  }

  findById(id: number, active: boolean): CreateUserDto | undefined {
    console.log(id);
    let temp = this.users.find((user) => user.id == id);
    console.log(temp);
    if (temp == undefined)
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    return temp;
  }

  findAll() {
    return this.userRepository.find();
  }
}
