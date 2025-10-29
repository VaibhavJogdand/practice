import {
  IsBooleanString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @IsInt()
  id: number;

  @IsString()
  @MaxLength(10)
  name: string;

  @IsString()
  gender: string;

  @IsBooleanString()
  @IsOptional()
  active?: boolean;
}
