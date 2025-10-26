import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Carrier } from '../../database/entities';

@Injectable()
export class CarriersService {
  constructor(
    @InjectRepository(Carrier)
    private readonly carrierRepo: Repository<Carrier>,
  ) {}

  create(data: Partial<Carrier>) {
    return this.carrierRepo.save(this.carrierRepo.create(data));
  }

  async findAll() {
    const data = await this.carrierRepo.find();
    return {
      data,
      total: data.length,
      page: 1,
      page_size: data.length,
      total_pages: 1,
    };
  }

  findById(carrier_id: string) {
    return this.carrierRepo.findOne({ where: { carrier_id } });
  }

  async search(opts: {
    carrier_id?: string;
    carrier_name?: string;
    carrier_code?: string;
    type?: any;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const queryBuilder = this.carrierRepo.createQueryBuilder('carrier');

    if (opts.carrier_id) {
      queryBuilder.andWhere('carrier.carrier_id = :carrier_id', {
        carrier_id: opts.carrier_id,
      });
    }
    if (opts.carrier_name) {
      queryBuilder.andWhere('carrier.carrier_name ILIKE :carrier_name', {
        carrier_name: `%${opts.carrier_name}%`,
      });
    }
    if (opts.carrier_code) {
      queryBuilder.andWhere('carrier.carrier_code ILIKE :carrier_code', {
        carrier_code: `%${opts.carrier_code}%`,
      });
    }
    if (opts.type) {
      queryBuilder.andWhere('carrier.type = :type', { type: opts.type });
    }

    const sortBy = opts.sort_by || 'carrier_name';
    const sortDir = opts.sort_dir || 'ASC';
    queryBuilder.orderBy(`carrier.${sortBy}`, sortDir);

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

  async update(carrier_id: string, data: Partial<Carrier>) {
    const existing = await this.carrierRepo.findOne({ where: { carrier_id } });
    if (!existing) {
      throw new NotFoundException(`Carrier with id ${carrier_id} not found`);
    }
    await this.carrierRepo.update(carrier_id, data);
    return this.findById(carrier_id);
  }

  async delete(carrier_id: string) {
    const existing = await this.carrierRepo.findOne({ where: { carrier_id } });
    if (!existing) {
      throw new NotFoundException(`Carrier with id ${carrier_id} not found`);
    }
    await this.carrierRepo.delete(carrier_id);
    return { success: true, message: 'Carrier deleted successfully' };
  }
}
