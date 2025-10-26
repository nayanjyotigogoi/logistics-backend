import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsDateString,
  IsEnum,
  IsArray,
  IsUUID,
} from 'class-validator';
import { AWBStatus } from '@/database/entities/enums';

export class CreateMasterAwbDto {
  @ApiProperty()
  @IsString()
  master_number: string;

  @ApiProperty()
  @IsString()
  job_id: string;

  @ApiProperty()
  @IsString()
  carrier_id: string;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  issue_date: string;

  @ApiPropertyOptional({ enum: AWBStatus })
  @IsOptional()
  @IsEnum(AWBStatus)
  status?: AWBStatus;

  @ApiProperty({
    description: 'Array of House AWB IDs to link with this Master AWB',
    type: [String],
    example: ['99f55313-0d64-4390-87d1-44182006a6c0'],
  })
  @IsArray()
  @IsUUID('all', { each: true })
  house_awb_ids: string[];
}
