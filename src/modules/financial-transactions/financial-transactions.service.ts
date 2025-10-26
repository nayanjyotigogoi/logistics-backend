import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FinancialTransaction, CostCenter } from '../../database/entities';

@Injectable()
export class FinancialTransactionsService {
  constructor(
    @InjectRepository(FinancialTransaction)
    private readonly financialTransactionRepo: Repository<FinancialTransaction>,
    @InjectRepository(CostCenter)
    private readonly costCenterRepo: Repository<CostCenter>,
  ) {}

  async create(data: Partial<FinancialTransaction>) {
    const missing: string[] = [];

    if (data.cost_center_id) {
      const cc = await this.costCenterRepo.findOne({
        where: { cost_center_id: data.cost_center_id },
      });
      if (!cc) missing.push(`cost_center_id ${data.cost_center_id} not found`);
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    return this.financialTransactionRepo.save(
      this.financialTransactionRepo.create(data as any),
    );
  }

  findAll() {
    return this.financialTransactionRepo.find();
  }

  findById(transaction_id: string) {
    return this.financialTransactionRepo.findOne({ where: { transaction_id } });
  }

  async search(opts: {
    transaction_id?: string;
    cost_center_id?: number;
    transaction_type?: any;
    reference_type?: any;
    transaction_date_from?: Date;
    transaction_date_to?: Date;
    page?: number;
    page_size?: number;
  }) {
    const qb = this.financialTransactionRepo.createQueryBuilder('ft');

    if (opts.transaction_id)
      qb.andWhere('ft.transaction_id = :transaction_id', {
        transaction_id: opts.transaction_id,
      });
    if (opts.cost_center_id)
      qb.andWhere('ft.cost_center_id = :cost_center_id', {
        cost_center_id: opts.cost_center_id,
      });
    if (opts.transaction_type)
      qb.andWhere('ft.transaction_type = :transaction_type', {
        transaction_type: opts.transaction_type,
      });
    if (opts.reference_type)
      qb.andWhere('ft.reference_type = :reference_type', {
        reference_type: opts.reference_type,
      });
    if (opts.transaction_date_from)
      qb.andWhere('ft.transaction_date >= :from', {
        from: opts.transaction_date_from,
      });
    if (opts.transaction_date_to)
      qb.andWhere('ft.transaction_date <= :to', {
        to: opts.transaction_date_to,
      });

    const page = opts.page && opts.page > 0 ? opts.page : 1;
    let pageSize = opts.page_size && opts.page_size > 0 ? opts.page_size : 25;
    const MAX_PAGE_SIZE = 100;
    if (pageSize > MAX_PAGE_SIZE) pageSize = MAX_PAGE_SIZE;

    qb.orderBy('ft.transaction_date', 'DESC');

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
