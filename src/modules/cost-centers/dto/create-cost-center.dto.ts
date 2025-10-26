import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsEnum } from 'class-validator';
import { CostCenterStatus } from '@/database/entities/enums';

export class CreateCostCenterDto {
  @ApiProperty()
  @IsString()
  cost_center_code: string;

  @ApiProperty()
  @IsString()
  job_id: string;

  @ApiProperty({ type: 'number' })
  @IsOptional()
  @IsNumber()
  estimated_income?: number;

  @ApiProperty({ type: 'number' })
  @IsOptional()
  @IsNumber()
  actual_income?: number;

  @ApiProperty({ type: 'number' })
  @IsOptional()
  @IsNumber()
  estimated_expense?: number;

  @ApiProperty({ type: 'number' })
  @IsOptional()
  @IsNumber()
  actual_expense?: number;

  @ApiPropertyOptional({ enum: CostCenterStatus })
  @IsOptional()
  @IsEnum(CostCenterStatus)
  status?: CostCenterStatus;
}
