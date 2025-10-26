import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Party } from '../../database/entities';

@Injectable()
export class PartiesService {
  constructor(
    @InjectRepository(Party)
    private readonly partyRepo: Repository<Party>,
  ) {}

  create(data: Partial<Party>) {
    return this.partyRepo.save(this.partyRepo.create(data));
  }

  async findAll() {
    const data = await this.partyRepo.find();
    return {
      data,
      total: data.length,
      page: 1,
      page_size: data.length,
      total_pages: 1,
    };
  }

  findById(party_id: string) {
    return this.partyRepo.findOne({ where: { party_id } });
  }

  async search(opts: {
    party_id?: string;
    name?: string;
    short_name?: string;
    type?: any;
    contact_person?: string;
    email?: string;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const queryBuilder = this.partyRepo.createQueryBuilder('party');

    if (opts.party_id) {
      queryBuilder.andWhere('party.party_id = :party_id', {
        party_id: opts.party_id,
      });
    }
    if (opts.name) {
      queryBuilder.andWhere('party.name ILIKE :name', {
        name: `%${opts.name}%`,
      });
    }
    if (opts.short_name) {
      queryBuilder.andWhere('party.short_name ILIKE :short_name', {
        short_name: `%${opts.short_name}%`,
      });
    }
    if (opts.type) {
      queryBuilder.andWhere('party.type = :type', { type: opts.type });
    }
    if (opts.contact_person) {
      queryBuilder.andWhere('party.contact_person ILIKE :contact_person', {
        contact_person: `%${opts.contact_person}%`,
      });
    }
    if (opts.email) {
      queryBuilder.andWhere('party.email ILIKE :email', {
        email: `%${opts.email}%`,
      });
    }

    const sortBy = opts.sort_by || 'name';
    const sortDir = opts.sort_dir || 'ASC';
    queryBuilder.orderBy(`party.${sortBy}`, sortDir);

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

  async update(party_id: string, data: Partial<Party>) {
    const existing = await this.partyRepo.findOne({ where: { party_id } });
    if (!existing) {
      throw new NotFoundException(`Party with id ${party_id} not found`);
    }
    await this.partyRepo.update(party_id, data);
    return this.findById(party_id);
  }

  async delete(party_id: string) {
    const existing = await this.partyRepo.findOne({ where: { party_id } });
    if (!existing) {
      throw new NotFoundException(`Party with id ${party_id} not found`);
    }
    await this.partyRepo.delete(party_id);
    return { success: true, message: 'Party deleted successfully' };
  }
}
