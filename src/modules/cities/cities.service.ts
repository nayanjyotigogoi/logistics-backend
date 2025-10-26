import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { City } from '../../database/entities';

@Injectable()
export class CitiesService {
  constructor(
    @InjectRepository(City)
    private readonly cityRepo: Repository<City>,
  ) {}

  create(data: Partial<City>) {
    return this.cityRepo.save(this.cityRepo.create(data));
  }

  async findAll() {
    const data = await this.cityRepo.find({
      relations: ['country'],
    });
    return {
      data,
      total: data.length,
      page: 1,
      page_size: data.length,
      total_pages: 1,
    };
  }

  findById(city_id: string) {
    return this.cityRepo.findOne({
      where: { city_id },
      relations: ['country'],
    });
  }

  async search(opts: {
    city_id?: string;
    city_name?: string;
    city_code?: string;
    country_id?: number;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const queryBuilder = this.cityRepo
      .createQueryBuilder('city')
      .leftJoinAndSelect('city.country', 'country');

    if (opts.city_id) {
      queryBuilder.andWhere('city.city_id = :city_id', {
        city_id: opts.city_id,
      });
    }
    if (opts.city_name) {
      queryBuilder.andWhere('city.city_name ILIKE :city_name', {
        city_name: `%${opts.city_name}%`,
      });
    }
    if (opts.city_code) {
      queryBuilder.andWhere('city.city_code ILIKE :city_code', {
        city_code: `%${opts.city_code}%`,
      });
    }
    if (opts.country_id) {
      queryBuilder.andWhere('city.country_id = :country_id', {
        country_id: opts.country_id,
      });
    }

    const sortBy = opts.sort_by || 'city_name';
    const sortDir = opts.sort_dir || 'ASC';
    queryBuilder.orderBy(`city.${sortBy}`, sortDir);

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

  async update(city_id: string, data: Partial<City>) {
    const existing = await this.cityRepo.findOne({ where: { city_id } });
    if (!existing) {
      throw new NotFoundException(`City with id ${city_id} not found`);
    }
    await this.cityRepo.update(city_id, data);
    return this.findById(city_id);
  }

  async delete(city_id: string) {
    const existing = await this.cityRepo.findOne({ where: { city_id } });
    if (!existing) {
      throw new NotFoundException(`City with id ${city_id} not found`);
    }
    await this.cityRepo.delete(city_id);
    return { success: true, message: 'City deleted successfully' };
  }
}
