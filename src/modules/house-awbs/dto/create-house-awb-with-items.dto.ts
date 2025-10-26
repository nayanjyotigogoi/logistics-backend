import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  IsEnum,
  IsArray,
  ValidateNested,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { AWBStatus } from '@/database/entities/enums';

export class CreateItemForHouseAwbDto {
  @ApiProperty()
  @IsInt()
  commodity_id: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  master_awb_id?: number;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsNumber()
  quantity: number;

  @ApiProperty()
  @IsString()
  unit: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  volume?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  weight?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  package_count?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  package_type?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  value?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  currency?: string;
}

export class CreateHouseAwbWithItemsDto {
  @ApiProperty()
  @IsString()
  house_number: string;

  @ApiProperty()
  @IsInt()
  job_id: number;

  @ApiProperty()
  @IsInt()
  master_id: number;

  @ApiProperty()
  @IsInt()
  shipper_id: number;

  @ApiProperty()
  @IsInt()
  consignee_id: number;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  issue_date: string;

  @ApiPropertyOptional({ enum: AWBStatus })
  @IsOptional()
  @IsEnum(AWBStatus)
  status?: AWBStatus;

  @ApiProperty({ type: [CreateItemForHouseAwbDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemForHouseAwbDto)
  items: CreateItemForHouseAwbDto[];
}
