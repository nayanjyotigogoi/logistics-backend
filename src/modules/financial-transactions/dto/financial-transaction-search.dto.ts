import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt, IsEnum, IsDateString } from 'class-validator';
import { TransactionType, ReferenceType } from '@/database/entities/enums';

export class FinancialTransactionSearchDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  transaction_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  cost_center_id?: number;

  @ApiPropertyOptional({ enum: TransactionType })
  @IsOptional()
  @IsEnum(TransactionType)
  transaction_type?: TransactionType;

  @ApiPropertyOptional({ enum: ReferenceType })
  @IsOptional()
  @IsEnum(ReferenceType)
  reference_type?: ReferenceType;

  @ApiPropertyOptional({ type: 'string', format: 'date-time' })
  @IsOptional()
  @IsDateString()
  transaction_date_from?: string;

  @ApiPropertyOptional({ type: 'string', format: 'date-time' })
  @IsOptional()
  @IsDateString()
  transaction_date_to?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  page?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  page_size?: number;
}
