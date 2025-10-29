import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { UserSignupDto } from './dto/user-singup.dto';
import { LoginUserDto } from './dto/user.login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async loginUser(loginData: LoginUserDto) {
    const { email, password } = loginData;

    const user = await this.userRepository.findOne({
      where: { email },
      select: ['email', 'password', 'name'],
    });

    if (user?.password == password) {
      let token = await this.jwtService.signAsync(
        { email },
        { secret: 'Vaibhav' },
      );

      return { message: 'Login successful', token };
    } else return 'Wrong credentials';
  }

  singupUser(userData: UserSignupDto) {
    const newUser = this.userRepository.create(userData);
    this.userRepository.save(newUser);

    return 'User created successfully';
  }
}
