import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CostCenter, Job } from '../../database/entities';

@Injectable()
export class CostCentersService {
  constructor(
    @InjectRepository(CostCenter)
    private readonly costCenterRepo: Repository<CostCenter>,
    @InjectRepository(Job)
    private readonly jobRepo: Repository<Job>,
  ) {}

  async create(data: Partial<CostCenter>) {
    const missing: string[] = [];

    if (data.job_id) {
      const j = await this.jobRepo.findOne({ where: { job_id: data.job_id } });
      if (!j) missing.push(`job_id ${data.job_id} not found`);
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    return this.costCenterRepo.save(this.costCenterRepo.create(data));
  }

  findAll() {
    return this.costCenterRepo.find();
  }

  findById(cost_center_id: string) {
    return this.costCenterRepo.findOne({ where: { cost_center_id } });
  }

  async search(opts: {
    cost_center_id?: number;
    job_id?: string;
    cost_center_code?: string;
    status?: any;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const qb = this.costCenterRepo.createQueryBuilder('cc');

    if (opts.cost_center_id)
      qb.andWhere('cc.cost_center_id = :cost_center_id', {
        cost_center_id: opts.cost_center_id,
      });
    if (opts.job_id)
      qb.andWhere('cc.job_id = :job_id', { job_id: opts.job_id });
    if (opts.cost_center_code)
      qb.andWhere('cc.cost_center_code ILIKE :code', {
        code: `%${opts.cost_center_code}%`,
      });
    if (opts.status)
      qb.andWhere('cc.status = :status', { status: opts.status });

    const page = opts.page && opts.page > 0 ? opts.page : 1;
    let pageSize = opts.page_size && opts.page_size > 0 ? opts.page_size : 25;
    const MAX_PAGE_SIZE = 100;
    if (pageSize > MAX_PAGE_SIZE) pageSize = MAX_PAGE_SIZE;

    const sortBy = opts.sort_by || 'created_date';
    const sortDir = opts.sort_dir || 'DESC';

    const allowedSorts = new Set([
      'created_date',
      'cost_center_code',
      'status',
    ]);
    const orderColumn = allowedSorts.has(sortBy)
      ? `cc.${sortBy}`
      : 'cc.created_date';

    qb.orderBy(orderColumn, sortDir);

    qb.skip((page - 1) * pageSize).take(pageSize);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      page_size: pageSize,
      total_pages: Math.ceil(total / pageSize),
    };
  }
}
