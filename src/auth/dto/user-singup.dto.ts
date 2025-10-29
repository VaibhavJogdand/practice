import {
  IsBooleanString,
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UserSignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @MaxLength(10)
  name: string;

  @IsString()
  gender: string;

  @IsString()
  password: string;
}
