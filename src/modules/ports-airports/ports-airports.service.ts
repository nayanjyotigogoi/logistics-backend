import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PortAirport } from '../../database/entities';

@Injectable()
export class PortsAirportsService {
  constructor(
    @InjectRepository(PortAirport)
    private readonly portAirportRepo: Repository<PortAirport>,
  ) {}

  create(data: Partial<PortAirport>) {
    return this.portAirportRepo.save(this.portAirportRepo.create(data));
  }

  async findAll() {
    const data = await this.portAirportRepo.find({
      relations: ['city'],
    });
    return {
      data,
      total: data.length,
      page: 1,
      page_size: data.length,
      total_pages: 1,
    };
  }

  findById(port_id: string) {
    return this.portAirportRepo.findOne({
      where: { port_id },
      relations: ['city'],
    });
  }

  async search(opts: {
    port_id?: string;
    port_name?: string;
    port_code?: string;
    type?: any;
    city_id?: number;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const queryBuilder = this.portAirportRepo
      .createQueryBuilder('port')
      .leftJoinAndSelect('port.city', 'city');

    if (opts.port_id) {
      queryBuilder.andWhere('port.port_id = :port_id', {
        port_id: opts.port_id,
      });
    }
    if (opts.port_name) {
      queryBuilder.andWhere('port.port_name ILIKE :port_name', {
        port_name: `%${opts.port_name}%`,
      });
    }
    if (opts.port_code) {
      queryBuilder.andWhere('port.port_code ILIKE :port_code', {
        port_code: `%${opts.port_code}%`,
      });
    }
    if (opts.type) {
      queryBuilder.andWhere('port.port_type = :type', { type: opts.type });
    }
    if (opts.city_id) {
      queryBuilder.andWhere('port.city_id = :city_id', {
        city_id: opts.city_id,
      });
    }

    const sortBy = opts.sort_by || 'port_name';
    const sortDir = opts.sort_dir || 'ASC';
    queryBuilder.orderBy(`port.${sortBy}`, sortDir);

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

  async update(port_id: string, data: Partial<PortAirport>) {
    const existing = await this.portAirportRepo.findOne({ where: { port_id } });
    if (!existing) {
      throw new NotFoundException(`Port/Airport with id ${port_id} not found`);
    }
    await this.portAirportRepo.update(port_id, data);
    return this.findById(port_id);
  }

  async delete(port_id: string) {
    const existing = await this.portAirportRepo.findOne({ where: { port_id } });
    if (!existing) {
      throw new NotFoundException(`Port/Airport with id ${port_id} not found`);
    }
    await this.portAirportRepo.delete(port_id);
    return { success: true, message: 'Port/Airport deleted successfully' };
  }
}
