import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Country } from '../../database/entities';

@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepo: Repository<Country>,
  ) {}

  create(data: Partial<Country>) {
    return this.countryRepo.save(this.countryRepo.create(data));
  }

  async findAll() {
    const data = await this.countryRepo.find();
    return {
      data,
      total: data.length,
      page: 1,
      page_size: data.length,
      total_pages: 1,
    };
  }

  findById(country_id: string) {
    return this.countryRepo.findOne({ where: { country_id } });
  }

  async search(opts: {
    country_id?: string;
    country_name?: string;
    country_code?: string;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const queryBuilder = this.countryRepo.createQueryBuilder('country');

    if (opts.country_id) {
      queryBuilder.andWhere('country.country_id = :country_id', {
        country_id: opts.country_id,
      });
    }
    if (opts.country_name) {
      queryBuilder.andWhere('country.country_name ILIKE :country_name', {
        country_name: `%${opts.country_name}%`,
      });
    }
    if (opts.country_code) {
      queryBuilder.andWhere('country.country_code ILIKE :country_code', {
        country_code: `%${opts.country_code}%`,
      });
    }

    const sortBy = opts.sort_by || 'country_name';
    const sortDir = opts.sort_dir || 'ASC';
    queryBuilder.orderBy(`country.${sortBy}`, sortDir);

    const page = opts.page || 1;
    const pageSize = opts.page_size || 25;
    const skip = (page - 1) * pageSize;

    queryBuilder.skip(skip).take(pageSize);

    const [data, total] = await queryBuilder.getManyAndCount();

    return {
      data,
      total,
      page,
      page_size: pageSize,
      total_pages: Math.ceil(total / pageSize),
    };
  }

  async update(country_id: string, data: Partial<Country>) {
    const existing = await this.countryRepo.findOne({ where: { country_id } });
    if (!existing) {
      throw new NotFoundException(`Country with id ${country_id} not found`);
    }
    await this.countryRepo.update(country_id, data);
    return this.findById(country_id);
  }

  async delete(country_id: string) {
    const existing = await this.countryRepo.findOne({ where: { country_id } });
    if (!existing) {
      throw new NotFoundException(`Country with id ${country_id} not found`);
    }
    await this.countryRepo.delete(country_id);
    return { success: true, message: 'Country deleted successfully' };
  }
}
