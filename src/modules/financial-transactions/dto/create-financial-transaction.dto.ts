import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsOptional,
  IsEnum,
  IsNumber,
  IsDateString,
  IsBoolean,
} from 'class-validator';
import { TransactionType, ReferenceType } from '@/database/entities/enums';

export class CreateFinancialTransactionDto {
  @ApiProperty()
  @IsInt()
  cost_center_id: number;

  @ApiProperty({ enum: TransactionType })
  @IsEnum(TransactionType)
  transaction_type: TransactionType;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  amount: number;

  @ApiProperty()
  @IsString()
  currency: string;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  transaction_date: string;

  @ApiPropertyOptional({ enum: ReferenceType })
  @IsOptional()
  @IsEnum(ReferenceType)
  reference_type?: ReferenceType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  reference_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  is_provisional?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;
}
