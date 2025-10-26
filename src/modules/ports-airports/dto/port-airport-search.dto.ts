import { IsOptional, IsString, IsInt, Min, IsIn } from 'class-validator';
import { Type } from 'class-transformer';
import { PortOrAirportType } from '../../../database/entities/enums';

export class PortAirportSearchDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  port_id?: number;

  @IsOptional()
  @IsString()
  port_name?: string;

  @IsOptional()
  @IsString()
  port_code?: string;

  @IsOptional()
  @IsIn(Object.values(PortOrAirportType))
  type?: PortOrAirportType;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  city_id?: number;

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
  sort_by?: string = 'port_name';

  @IsOptional()
  @IsString()
  sort_dir?: 'ASC' | 'DESC' = 'ASC';
}
