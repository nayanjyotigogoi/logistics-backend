import { IsOptional, IsString, IsInt, Min, IsIn } from 'class-validator';
import { Type } from 'class-transformer';
import { CarrierType } from '../../../database/entities/enums';

export class CarrierSearchDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  carrier_id?: number;

  @IsOptional()
  @IsString()
  carrier_name?: string;

  @IsOptional()
  @IsString()
  carrier_code?: string;

  @IsOptional()
  @IsIn(Object.values(CarrierType))
  type?: CarrierType;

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
  sort_by?: string = 'carrier_name';

  @IsOptional()
  @IsString()
  sort_dir?: 'ASC' | 'DESC' = 'ASC';
}
