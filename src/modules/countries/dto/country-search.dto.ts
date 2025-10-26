import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CountrySearchDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  country_id?: number;

  @IsOptional()
  @IsString()
  country_name?: string;

  @IsOptional()
  @IsString()
  country_code?: string;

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
  sort_by?: string = 'country_name';

  @IsOptional()
  @IsString()
  sort_dir?: 'ASC' | 'DESC' = 'ASC';
}
