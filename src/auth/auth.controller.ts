import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserSignupDto } from './dto/user-singup.dto';
import { AuthService } from './auth.service';
import { LoginUserDto } from './dto/user.login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signup')
  async signup(@Body() signupUserDto: UserSignupDto) {
    return this.authService.singupUser(signupUserDto);
  }

  @Post('/login')
  async login(@Body() loginUserDto: LoginUserDto) {
    return this.authService.loginUser(loginUserDto);
  }
}
