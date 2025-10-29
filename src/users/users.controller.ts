import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './interfaces/user.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}

  @UseGuards(AuthGuard)
  @Get()
  async findAll(@Request() request: any): Promise<User[]> {
    console.log(request.user);

    return this.userService.findAll();
  }

  @Get('/:id')
  async getSingleUser(
    @Param('id') id: string,
    @Query('active') active: string,
  ): Promise<User | undefined> {
    return this.userService.findById(+id, active === 'true');
  }

  @Post()
  async createUser(@Body() user: CreateUserDto) {
    return this.userService.create(user);
  }
}
