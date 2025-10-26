import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  HouseAWB,
  Job,
  MasterAWB,
  Party,
  Item,
  Commodity,
} from '../../database/entities';

@Injectable()
export class HouseAwbsService {
  constructor(
    @InjectRepository(HouseAWB)
    private readonly houseAwbRepo: Repository<HouseAWB>,
    @InjectRepository(Job)
    private readonly jobRepo: Repository<Job>,
    @InjectRepository(MasterAWB)
    private readonly masterAwbRepo: Repository<MasterAWB>,
    @InjectRepository(Party)
    private readonly partyRepo: Repository<Party>,
    @InjectRepository(Item)
    private readonly itemRepo: Repository<Item>,
    @InjectRepository(Commodity)
    private readonly commodityRepo: Repository<Commodity>,
  ) {}

  async create(data: Partial<HouseAWB>) {
    const missing: string[] = [];

    // ensure job exists
    if (data.job_id) {
      const j = await this.jobRepo.findOne({ where: { job_id: data.job_id } });
      if (!j) missing.push(`job_id ${data.job_id} not found`);
    }

    // ensure master awb exists
    if (data.master_id) {
      const m = await this.masterAwbRepo.findOne({
        where: { master_id: data.master_id },
      });
      if (!m) missing.push(`master_id ${data.master_id} not found`);
    }

    // ensure parties exist
    if (data.shipper_id) {
      const s = await this.partyRepo.findOne({
        where: { party_id: data.shipper_id },
      });
      if (!s) missing.push(`shipper_id ${data.shipper_id} not found`);
    }
    if (data.consignee_id) {
      const c = await this.partyRepo.findOne({
        where: { party_id: data.consignee_id },
      });
      if (!c) missing.push(`consignee_id ${data.consignee_id} not found`);
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    return this.houseAwbRepo.save(this.houseAwbRepo.create(data));
  }

  async createWithItems(data: {
    house_number: string;
    job_id: string;
    master_id: string;
    shipper_id: string;
    consignee_id: string;
    issue_date: Date;
    status?: any;
    items: Array<{
      commodity_id: string;
      master_awb_id?: string;
      description: string;
      quantity: number;
      unit: string;
      volume?: number;
      weight?: number;
      package_count?: number;
      package_type?: string;
      value?: number;
      currency?: string;
    }>;
  }) {
    const missing: string[] = [];

    // ensure job exists
    if (data.job_id) {
      const j = await this.jobRepo.findOne({ where: { job_id: data.job_id } });
      if (!j) missing.push(`job_id ${data.job_id} not found`);
    }

    // ensure master awb exists
    if (data.master_id) {
      const m = await this.masterAwbRepo.findOne({
        where: { master_id: data.master_id },
      });
      if (!m) missing.push(`master_id ${data.master_id} not found`);
    }

    // ensure parties exist
    if (data.shipper_id) {
      const s = await this.partyRepo.findOne({
        where: { party_id: data.shipper_id },
      });
      if (!s) missing.push(`shipper_id ${data.shipper_id} not found`);
    }
    if (data.consignee_id) {
      const c = await this.partyRepo.findOne({
        where: { party_id: data.consignee_id },
      });
      if (!c) missing.push(`consignee_id ${data.consignee_id} not found`);
    }

    // ensure commodities exist
    if (data.items && data.items.length > 0) {
      for (const item of data.items) {
        if (item.commodity_id) {
          const comm = await this.commodityRepo.findOne({
            where: { commodity_id: item.commodity_id },
          });
          if (!comm)
            missing.push(`commodity_id ${item.commodity_id} not found`);
        }
      }
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    // Create House AWB
    const houseAwbData: Partial<HouseAWB> = {
      house_number: data.house_number,
      job_id: data.job_id,
      master_id: data.master_id || null,
      shipper_id: data.shipper_id,
      consignee_id: data.consignee_id,
      issue_date: data.issue_date,
      status: data.status || 'draft',
      is_active: true,
    };

    const houseAwb = await this.houseAwbRepo.save(
      this.houseAwbRepo.create(houseAwbData),
    );

    // Create items
    if (data.items && data.items.length > 0) {
      const itemsData = data.items.map((item) => ({
        commodity_id: item.commodity_id,
        house_awb_id: houseAwb.house_id,
        master_awb_id: item.master_awb_id || null,
        description: item.description,
        quantity: item.quantity,
        unit: item.unit,
        volume: item.volume || null,
        weight: item.weight || null,
        package_count: item.package_count || null,
        package_type: item.package_type || null,
        value: item.value || null,
        currency: item.currency || null,
        is_active: true,
      }));

      await this.itemRepo.save(this.itemRepo.create(itemsData));
    }

    // Return House AWB with items
    const result = await this.houseAwbRepo.findOne({
      where: { house_id: houseAwb.house_id },
      relations: [
        'job',
        'shipper',
        'consignee',
        'master_awb',
        'items',
        'items.commodity',
      ],
    });

    return {
      success: true,
      data: result,
      message: 'House AWB created successfully with items',
    };
  }

  async findAll(
    options: { page?: number; limit?: number; search?: string } = {},
  ) {
    const { page = 1, limit = 10, search } = options;
    const skip = (page - 1) * limit;

    const queryBuilder = this.houseAwbRepo
      .createQueryBuilder('houseAwb')
      .leftJoinAndSelect('houseAwb.job', 'job')
      .leftJoinAndSelect('houseAwb.shipper', 'shipper')
      .leftJoinAndSelect('houseAwb.consignee', 'consignee')
      .leftJoinAndSelect('houseAwb.master_awb', 'master_awb')
      .leftJoinAndSelect('houseAwb.items', 'items')
      .leftJoinAndSelect('items.commodity', 'commodity')
      .orderBy('houseAwb.issue_date', 'DESC');

    if (search) {
      queryBuilder.where('houseAwb.house_number ILIKE :search', {
        search: `%${search}%`,
      });
    }

    const [result, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    const totalPages = Math.ceil(total / limit);

    return {
      success: true,
      data: {
        data: result,
        total,
        page,
        limit,
        totalPages,
      },
      message: 'House AWBs retrieved successfully',
    };
  }

  findById(house_id: string) {
    return this.houseAwbRepo.findOne({
      where: { house_id },
      relations: [
        'job',
        'shipper',
        'consignee',
        'master_awb',
        'items',
        'items.commodity',
      ],
    });
  }

  async update(house_id: string, data: any) {
    const houseAwb = await this.houseAwbRepo.findOne({
      where: { house_id },
    });

    if (!houseAwb) {
      throw new NotFoundException(`House AWB with ID ${house_id} not found`);
    }

    // Update House AWB
    const updateData = {
      house_number: data.house_number,
      shipper_id: data.shipper_id,
      consignee_id: data.consignee_id,
      issue_date: new Date(data.issue_date),
      status: data.status || 'draft',
      master_id: data.master_id || null,
    };

    await this.houseAwbRepo.update(house_id, updateData);

    // Update items if provided
    if (data.items && data.items.length > 0) {
      // Delete existing items
      await this.itemRepo.delete({ house_awb_id: house_id });

      // Create new items
      const itemsData = data.items.map((item: any) => ({
        commodity_id: item.commodity_id,
        house_awb_id: house_id,
        description: item.description,
        quantity: item.quantity.toString(),
        unit: item.unit,
        volume: item.volume ? item.volume.toString() : null,
        weight: item.weight ? item.weight.toString() : null,
        package_count: item.package_count || null,
        package_type: item.package_type || null,
        value: item.value ? item.value.toString() : null,
        currency: item.currency || null,
        is_active: true,
      }));

      await this.itemRepo.save(this.itemRepo.create(itemsData));
    }

    // Return updated House AWB
    const updatedHouseAwb = await this.houseAwbRepo.findOne({
      where: { house_id },
      relations: [
        'job',
        'shipper',
        'consignee',
        'master_awb',
        'items',
        'items.commodity',
      ],
    });

    return {
      success: true,
      data: updatedHouseAwb,
      message: 'House AWB updated successfully',
    };
  }

  async delete(house_id: string) {
    const houseAwb = await this.houseAwbRepo.findOne({
      where: { house_id },
    });

    if (!houseAwb) {
      throw new NotFoundException(`House AWB with ID ${house_id} not found`);
    }

    // Soft delete by setting is_active to false
    await this.houseAwbRepo.update(house_id, { is_active: false });

    return {
      success: true,
      data: null,
      message: 'House AWB deleted successfully',
    };
  }

  async search(opts: {
    house_id?: string;
    job_id?: string;
    master_id?: string;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const qb = this.houseAwbRepo.createQueryBuilder('hawb');

    if (opts.house_id)
      qb.andWhere('hawb.house_id = :house_id', { house_id: opts.house_id });
    if (opts.job_id)
      qb.andWhere('hawb.job_id = :job_id', { job_id: opts.job_id });
    if (opts.master_id)
      qb.andWhere('hawb.master_id = :master_id', { master_id: opts.master_id });

    const page = opts.page && opts.page > 0 ? opts.page : 1;
    let pageSize = opts.page_size && opts.page_size > 0 ? opts.page_size : 25;
    const MAX_PAGE_SIZE = 100;
    if (pageSize > MAX_PAGE_SIZE) pageSize = MAX_PAGE_SIZE;

    const sortBy = opts.sort_by || 'issue_date';
    const sortDir = opts.sort_dir || 'DESC';

    const allowedSorts = new Set([
      'issue_date',
      'created_date',
      'house_number',
      'status',
    ]);
    const orderColumn = allowedSorts.has(sortBy)
      ? `hawb.${sortBy}`
      : 'hawb.issue_date';

    qb.orderBy(orderColumn, sortDir as 'ASC' | 'DESC');

    qb.skip((page - 1) * pageSize).take(pageSize);

    const [items, total] = await qb.getManyAndCount();

    return {
      data: items,
      total,
      page,
      page_size: pageSize,
      total_pages: Math.ceil(total / pageSize),
    };
  }
}
