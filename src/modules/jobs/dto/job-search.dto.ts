import {
  IsOptional,
  IsString,
  IsIn,
  IsInt,
  Min,
  IsISO8601,
} from 'class-validator';
import { Type } from 'class-transformer';
import { JobStatus, JobType } from '../../../database/entities/enums';

export class JobSearchDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  job_id?: number;

  @IsOptional()
  @IsString()
  job_number?: string;

  @IsOptional()
  @IsIn(['exact', 'contains', 'startsWith'])
  job_number_match?: 'exact' | 'contains' | 'startsWith' = 'contains';

  @IsOptional()
  @IsIn(Object.values(JobStatus))
  status?: JobStatus;

  @IsOptional()
  @IsIn(Object.values(JobType))
  job_type?: JobType;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  shipper_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  consignee_id?: number;

  @IsOptional()
  @IsISO8601()
  job_date_from?: string;

  @IsOptional()
  @IsISO8601()
  job_date_to?: string;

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
  sort_by?: string = 'job_date';

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sort_dir?: 'ASC' | 'DESC' = 'DESC';
}
