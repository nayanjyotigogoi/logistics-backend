import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Commodity } from '../../database/entities';

@Injectable()
export class CommoditiesService {
  constructor(
    @InjectRepository(Commodity)
    private readonly commodityRepo: Repository<Commodity>,
  ) {}

  create(data: Partial<Commodity>) {
    return this.commodityRepo.save(this.commodityRepo.create(data));
  }

  async findAll() {
    const data = await this.commodityRepo.find();
    return {
      data,
      total: data.length,
      page: 1,
      page_size: data.length,
      total_pages: 1,
    };
  }

  findById(commodity_id: string) {
    return this.commodityRepo.findOne({ where: { commodity_id } });
  }

  async search(opts: {
    commodity_id?: string;
    commodity_name?: string;
    commodity_code?: string;
    category?: string;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const queryBuilder = this.commodityRepo.createQueryBuilder('commodity');

    if (opts.commodity_id) {
      queryBuilder.andWhere('commodity.commodity_id = :commodity_id', {
        commodity_id: opts.commodity_id,
      });
    }
    if (opts.commodity_name) {
      queryBuilder.andWhere('commodity.commodity_name ILIKE :commodity_name', {
        commodity_name: `%${opts.commodity_name}%`,
      });
    }
    if (opts.commodity_code) {
      queryBuilder.andWhere('commodity.commodity_code ILIKE :commodity_code', {
        commodity_code: `%${opts.commodity_code}%`,
      });
    }
    if (opts.category) {
      queryBuilder.andWhere('commodity.category ILIKE :category', {
        category: `%${opts.category}%`,
      });
    }

    const sortBy = opts.sort_by || 'commodity_name';
    const sortDir = opts.sort_dir || 'ASC';
    queryBuilder.orderBy(`commodity.${sortBy}`, sortDir);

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

  async update(commodity_id: string, data: Partial<Commodity>) {
    const existing = await this.commodityRepo.findOne({
      where: { commodity_id },
    });
    if (!existing) {
      throw new NotFoundException(
        `Commodity with id ${commodity_id} not found`,
      );
    }
    await this.commodityRepo.update(commodity_id, data);
    return this.findById(commodity_id);
  }

  async delete(commodity_id: string) {
    const existing = await this.commodityRepo.findOne({
      where: { commodity_id },
    });
    if (!existing) {
      throw new NotFoundException(
        `Commodity with id ${commodity_id} not found`,
      );
    }
    await this.commodityRepo.delete(commodity_id);
    return { success: true, message: 'Commodity deleted successfully' };
  }
}
