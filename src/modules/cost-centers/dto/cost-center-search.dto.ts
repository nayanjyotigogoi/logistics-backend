import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt, IsString, IsEnum } from 'class-validator';
import { CostCenterStatus } from '@/database/entities/enums';

export class CostCenterSearchDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  cost_center_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  job_id?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  cost_center_code?: string;

  @ApiPropertyOptional({ enum: CostCenterStatus })
  @IsOptional()
  @IsEnum(CostCenterStatus)
  status?: CostCenterStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  page?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  page_size?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  sort_by?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  sort_dir?: 'ASC' | 'DESC';
}
