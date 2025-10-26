import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CommoditySearchDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  commodity_id?: number;

  @IsOptional()
  @IsString()
  commodity_name?: string;

  @IsOptional()
  @IsString()
  commodity_code?: string;

  @IsOptional()
  @IsString()
  category?: string;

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
  sort_by?: string = 'commodity_name';

  @IsOptional()
  @IsString()
  sort_dir?: 'ASC' | 'DESC' = 'ASC';
}
