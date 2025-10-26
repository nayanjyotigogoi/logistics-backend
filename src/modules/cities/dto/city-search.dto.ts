import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CitySearchDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  city_id?: number;

  @IsOptional()
  @IsString()
  city_name?: string;

  @IsOptional()
  @IsString()
  city_code?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  country_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page_size?: number = 25;

  @IsOptional()
  @IsString()
  sort_by?: string = 'city_name';

  @IsOptional()
  @IsString()
  sort_dir?: 'ASC' | 'DESC' = 'ASC';
}
