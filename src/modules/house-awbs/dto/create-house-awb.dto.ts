import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsDateString,
  IsEnum,
  IsOptional,
  IsArray,
  ValidateNested,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';
import { AWBStatus } from '../../../database/entities/enums';

export class CreateItemDto {
  @ApiProperty({ description: 'Commodity ID' })
  @IsString()
  @IsNotEmpty()
  commodity_id: string;

  @ApiProperty({ description: 'Item description' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: 'Quantity' })
  @IsString()
  @IsNotEmpty()
  quantity: string;

  @ApiProperty({ description: 'Unit of measurement' })
  @IsString()
  @IsNotEmpty()
  unit: string;

  @ApiProperty({ description: 'Volume in CBM', required: false })
  @IsString()
  @IsOptional()
  volume?: string;

  @ApiProperty({ description: 'Weight in KG', required: false })
  @IsString()
  @IsOptional()
  weight?: string;

  @ApiProperty({ description: 'Package count', required: false })
  @IsNumber()
  @IsOptional()
  package_count?: number;

  @ApiProperty({ description: 'Package type', required: false })
  @IsString()
  @IsOptional()
  package_type?: string;

  @ApiProperty({ description: 'Item value', required: false })
  @IsString()
  @IsOptional()
  value?: string;

  @ApiProperty({ description: 'Currency code', required: false })
  @IsString()
  @IsOptional()
  currency?: string;
}

export class CreateHouseAwbDto {
  @ApiProperty({ description: 'Job ID' })
  @IsString()
  @IsNotEmpty()
  job_id: string;

  @ApiProperty({ description: 'House AWB number' })
  @IsString()
  @IsNotEmpty()
  house_number: string;

  @ApiProperty({ description: 'Shipper ID' })
  @IsString()
  @IsNotEmpty()
  shipper_id: string;

  @ApiProperty({ description: 'Consignee ID' })
  @IsString()
  @IsNotEmpty()
  consignee_id: string;

  @ApiProperty({ description: 'Issue date' })
  @IsDateString()
  @IsNotEmpty()
  issue_date: string;

  @ApiProperty({ description: 'AWB status', enum: AWBStatus, required: false })
  @IsEnum(AWBStatus)
  @IsOptional()
  status?: AWBStatus;

  @ApiProperty({ description: 'Master AWB ID', required: false })
  @IsNumber()
  @IsOptional()
  master_id?: number;

  @ApiProperty({ description: 'Items', type: [CreateItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemDto)
  @IsNotEmpty()
  items: CreateItemDto[];
}
