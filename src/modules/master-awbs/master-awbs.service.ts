import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { MasterAWB, Job, Carrier, HouseAWB } from '../../database/entities';

@Injectable()
export class MasterAwbsService {
  constructor(
    @InjectRepository(MasterAWB)
    private readonly masterAwbRepo: Repository<MasterAWB>,
    @InjectRepository(Job)
    private readonly jobRepo: Repository<Job>,
    @InjectRepository(Carrier)
    private readonly carrierRepo: Repository<Carrier>,
    @InjectRepository(HouseAWB)
    private readonly houseAwbRepo: Repository<HouseAWB>,
  ) {}

  async create(data: Partial<MasterAWB> & { house_awb_ids?: string[] }) {
    const missing: string[] = [];

    // Validate job
    if (data.job_id) {
      const j = await this.jobRepo.findOne({ where: { job_id: data.job_id } });
      if (!j) missing.push(`job_id ${data.job_id} not found`);
    }

    // Validate carrier
    if (data.carrier_id) {
      const c = await this.carrierRepo.findOne({
        where: { carrier_id: data.carrier_id },
      });
      if (!c) missing.push(`carrier_id ${data.carrier_id} not found`);
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    // Start transaction
    const queryRunner =
      this.masterAwbRepo.manager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1️⃣ Create Master AWB
      const masterAwb = queryRunner.manager.create(MasterAWB, data);
      const savedMaster = await queryRunner.manager.save(masterAwb);

      // 2️⃣ Link all provided House AWBs
      if (data.house_awb_ids && data.house_awb_ids.length > 0) {
        await queryRunner.manager.update(
          'house_awbs',
          { house_id: In(data.house_awb_ids) },
          { master_id: savedMaster.master_id },
        );
      }

      // 3️⃣ Commit
      await queryRunner.commitTransaction();
      return savedMaster;
    } catch (err) {
      // 4️⃣ Rollback on error
      await queryRunner.rollbackTransaction();
      throw new BadRequestException(`Transaction failed: ${err.message}`);
    } finally {
      await queryRunner.release();
    }
  }

  findAll() {
    return this.masterAwbRepo.find({
      relations: ['job', 'carrier'],
    });
  }

  findById(master_id: string) {
    return this.masterAwbRepo.findOne({
      where: { master_id },
      relations: ['job', 'carrier'],
    });
  }

  async search(opts: {
    master_id?: number;
    job_id?: number;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const qb = this.masterAwbRepo.createQueryBuilder('mawb');

    if (opts.master_id)
      qb.andWhere('mawb.master_id = :master_id', { master_id: opts.master_id });
    if (opts.job_id)
      qb.andWhere('mawb.job_id = :job_id', { job_id: opts.job_id });

    const page = opts.page && opts.page > 0 ? opts.page : 1;
    let pageSize = opts.page_size && opts.page_size > 0 ? opts.page_size : 25;
    const MAX_PAGE_SIZE = 100;
    if (pageSize > MAX_PAGE_SIZE) pageSize = MAX_PAGE_SIZE;

    const sortBy = opts.sort_by || 'issue_date';
    const sortDir = opts.sort_dir || 'DESC';

    const allowedSorts = new Set([
      'issue_date',
      'created_date',
      'master_number',
      'status',
    ]);
    const orderColumn = allowedSorts.has(sortBy)
      ? `mawb.${sortBy}`
      : 'mawb.issue_date';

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

  async update(master_id: string, data: Partial<MasterAWB>) {
    const existing = await this.masterAwbRepo.findOne({ where: { master_id } });
    if (!existing) {
      throw new BadRequestException(
        `Master AWB with id ${master_id} not found`,
      );
    }

    const missing: string[] = [];

    // Validate job_id if provided
    if (data.job_id && data.job_id !== existing.job_id) {
      const j = await this.jobRepo.findOne({ where: { job_id: data.job_id } });
      if (!j) missing.push(`job_id ${data.job_id} not found`);
    }

    // Validate carrier_id if provided
    if (data.carrier_id && data.carrier_id !== existing.carrier_id) {
      const c = await this.carrierRepo.findOne({
        where: { carrier_id: data.carrier_id },
      });
      if (!c) missing.push(`carrier_id ${data.carrier_id} not found`);
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    await this.masterAwbRepo.update(master_id, data);
    return this.findById(master_id);
  }

  async delete(master_id: string) {
    const existing = await this.masterAwbRepo.findOne({
      where: { master_id },
    });

    if (!existing) {
      throw new BadRequestException(
        `Master AWB with id ${master_id} not found`,
      );
    }

    // Check if there are associated house AWBs
    const houseAwbCount = await this.houseAwbRepo.count({
      where: { master_id },
    });

    if (houseAwbCount > 0) {
      throw new BadRequestException(
        `Cannot delete Master AWB. It has ${houseAwbCount} associated House AWB(s). Please delete them first.`,
      );
    }

    await this.masterAwbRepo.delete(master_id);
    return { success: true, message: 'Master AWB deleted successfully' };
  }
}
