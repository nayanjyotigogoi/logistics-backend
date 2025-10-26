import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class ItemSearchDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  item_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  house_awb_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  master_awb_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  page?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  page_size?: number;
}
