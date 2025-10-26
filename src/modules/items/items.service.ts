import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item, Commodity, HouseAWB, MasterAWB } from '../../database/entities';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private readonly itemRepo: Repository<Item>,
    @InjectRepository(Commodity)
    private readonly commodityRepo: Repository<Commodity>,
    @InjectRepository(HouseAWB)
    private readonly houseAwbRepo: Repository<HouseAWB>,
    @InjectRepository(MasterAWB)
    private readonly masterAwbRepo: Repository<MasterAWB>,
  ) {}

  async create(data: Partial<Item>) {
    const missing: string[] = [];

    // ensure commodity exists
    if (data.commodity_id) {
      const c = await this.commodityRepo.findOne({
        where: { commodity_id: data.commodity_id },
      });
      if (!c) missing.push(`commodity_id ${data.commodity_id} not found`);
    }

    // ensure house_awb exists (now required)
    if (data.house_awb_id) {
      const h = await this.houseAwbRepo.findOne({
        where: { house_id: data.house_awb_id },
      });
      if (!h) missing.push(`house_awb_id ${data.house_awb_id} not found`);
    }

    // optional master_awb
    if (data.master_awb_id) {
      const m = await this.masterAwbRepo.findOne({
        where: { master_id: data.master_awb_id },
      });
      if (!m) missing.push(`master_awb_id ${data.master_awb_id} not found`);
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    return this.itemRepo.save(this.itemRepo.create(data));
  }

  async update(item_id: string, data: Partial<Item>) {
    const missing: string[] = [];

    // ensure item exists
    const existingItem = await this.itemRepo.findOne({ where: { item_id } });
    if (!existingItem) {
      throw new NotFoundException(`Item with id ${item_id} not found`);
    }

    // ensure commodity exists if provided
    if (data.commodity_id) {
      const c = await this.commodityRepo.findOne({
        where: { commodity_id: data.commodity_id },
      });
      if (!c) missing.push(`commodity_id ${data.commodity_id} not found`);
    }

    // ensure house_awb exists if provided
    if (data.house_awb_id) {
      const h = await this.houseAwbRepo.findOne({
        where: { house_id: data.house_awb_id },
      });
      if (!h) missing.push(`house_awb_id ${data.house_awb_id} not found`);
    }

    // ensure master_awb exists if provided
    if (data.master_awb_id) {
      const m = await this.masterAwbRepo.findOne({
        where: { master_id: data.master_awb_id },
      });
      if (!m) missing.push(`master_awb_id ${data.master_awb_id} not found`);
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    await this.itemRepo.update(item_id, data);
    return this.itemRepo.findOne({ where: { item_id } });
  }

  findAll() {
    return this.itemRepo.find();
  }

  findById(item_id: string) {
    return this.itemRepo.findOne({ where: { item_id } });
  }

  async search(opts: {
    item_id?: string;
    house_awb_id?: string;
    master_awb_id?: string;
    description?: string;
    page?: number;
    page_size?: number;
  }) {
    const qb = this.itemRepo.createQueryBuilder('item');

    if (opts.item_id)
      qb.andWhere('item.item_id = :item_id', { item_id: opts.item_id });
    if (opts.house_awb_id)
      qb.andWhere('item.house_awb_id = :house_awb_id', {
        house_awb_id: opts.house_awb_id,
      });
    if (opts.master_awb_id)
      qb.andWhere('item.master_awb_id = :master_awb_id', {
        master_awb_id: opts.master_awb_id,
      });
    if (opts.description)
      qb.andWhere('item.description ILIKE :description', {
        description: `%${opts.description}%`,
      });

    const page = opts.page && opts.page > 0 ? opts.page : 1;
    let pageSize = opts.page_size && opts.page_size > 0 ? opts.page_size : 25;
    const MAX_PAGE_SIZE = 100;
    if (pageSize > MAX_PAGE_SIZE) pageSize = MAX_PAGE_SIZE;

    qb.orderBy('item.item_id', 'DESC');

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
