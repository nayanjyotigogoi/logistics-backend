import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';

export class HouseAwbSearchDto {
  @ApiProperty({ description: 'House AWB ID', required: false })
  @IsString()
  @IsOptional()
  house_id?: string;

  @ApiProperty({ description: 'House AWB number', required: false })
  @IsString()
  @IsOptional()
  house_number?: string;

  @ApiProperty({ description: 'Job ID', required: false })
  @IsString()
  @IsOptional()
  job_id?: string;

  @ApiProperty({ description: 'Master AWB ID', required: false })
  @IsString()
  @IsOptional()
  master_id?: string;

  @ApiProperty({ description: 'Shipper ID', required: false })
  @IsString()
  @IsOptional()
  shipper_id?: string;

  @ApiProperty({ description: 'Consignee ID', required: false })
  @IsString()
  @IsOptional()
  consignee_id?: string;

  @ApiProperty({
    description: 'AWB status',
    required: false,
    enum: ['draft', 'issued', 'cancelled'],
  })
  @IsEnum(['draft', 'issued', 'cancelled'])
  @IsOptional()
  status?: string;

  @ApiProperty({ description: 'Page number', required: false, default: 1 })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : 1))
  page?: number;

  @ApiProperty({ description: 'Items per page', required: false, default: 10 })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : 10))
  page_size?: number;

  @ApiProperty({ description: 'Sort by field', required: false })
  @IsString()
  @IsOptional()
  sort_by?: string;

  @ApiProperty({
    description: 'Sort direction',
    required: false,
    enum: ['ASC', 'DESC'],
    default: 'DESC',
  })
  @IsEnum(['ASC', 'DESC'])
  @IsOptional()
  sort_dir?: 'ASC' | 'DESC';
}
