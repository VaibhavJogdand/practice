import {
  CanActivate,
  ExecutionContext,
  HttpException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    try {
      const authHeader = request.headers.authorization;
      const token = authHeader.split(' ')[1];

      if (!token) throw new UnauthorizedException('Please provide token');
      let user = await this.jwtService.verifyAsync(token, {
        secret: 'Vaibhav',
      });

      request['user'] = user;

      return true;
    } catch (error) {
      throw new HttpException('Something went wrong', 501);
    }
  }
}
