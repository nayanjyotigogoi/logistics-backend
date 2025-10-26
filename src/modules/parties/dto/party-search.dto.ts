import { IsOptional, IsString, IsInt, Min, IsIn } from 'class-validator';
import { Type } from 'class-transformer';
import { PartyType } from '../../../database/entities/enums';

export class PartySearchDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  party_id?: number;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  short_name?: string;

  @IsOptional()
  @IsIn(Object.values(PartyType))
  type?: PartyType;

  @IsOptional()
  @IsString()
  contact_person?: string;

  @IsOptional()
  @IsString()
  email?: string;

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
  sort_by?: string = 'name';

  @IsOptional()
  @IsString()
  sort_dir?: 'ASC' | 'DESC' = 'ASC';
}
