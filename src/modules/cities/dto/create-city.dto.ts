import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateCityDto {
  @ApiProperty()
  @IsString()
  city_name: string;

  @ApiProperty()
  @IsString()
  city_code: string;

  @ApiProperty()
  @IsString()
  country_id: string;
}
