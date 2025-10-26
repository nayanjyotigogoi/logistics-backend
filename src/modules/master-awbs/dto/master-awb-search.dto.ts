import { IsOptional, IsInt, Min, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class MasterAwbSearchDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  master_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  job_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page_size?: number = 25;

  @IsOptional()
  @IsString()
  sort_by?: string = 'issue_date';

  @IsOptional()
  @IsString()
  sort_dir?: 'ASC' | 'DESC' = 'DESC';
}
