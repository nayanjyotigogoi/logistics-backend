import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsDateString,
  IsNumber,
  IsString,
} from 'class-validator';
import { JobType, JobStatus } from '@/database/entities/enums';

export class CreateJobDto {
  @ApiProperty()
  @IsString()
  job_number: string;

  @ApiProperty({ enum: JobType })
  @IsEnum(JobType)
  job_type: JobType;

  @ApiProperty()
  @IsString()
  shipper_id: string;

  @ApiProperty()
  @IsString()
  consignee_id: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notify_party_id?: string;

  @ApiProperty()
  @IsString()
  carrier_id: string;

  @ApiProperty()
  @IsString()
  origin_port_id: string;

  @ApiProperty()
  @IsString()
  destination_port_id: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  loading_port_id?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  discharge_port_id?: string;

  @ApiPropertyOptional({ type: 'string' })
  @IsOptional()
  @IsString()
  sales_person_id?: string;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  job_date: string;

  @ApiPropertyOptional({ enum: JobStatus })
  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  gross_weight?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  chargeable_weight?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  package_count?: number;

  @ApiPropertyOptional({ type: 'string', format: 'date-time' })
  @IsOptional()
  @IsDateString()
  eta?: string;

  @ApiPropertyOptional({ type: 'string', format: 'date-time' })
  @IsOptional()
  @IsDateString()
  etd?: string;
}
