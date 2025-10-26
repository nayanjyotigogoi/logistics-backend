import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Job,
  Party,
  Carrier,
  PortAirport,
  User,
} from '../../database/entities';

@Injectable()
export class JobsService {
  constructor(
    @InjectRepository(Job)
    private readonly jobRepo: Repository<Job>,
    @InjectRepository(Party)
    private readonly partyRepo: Repository<Party>,
    @InjectRepository(Carrier)
    private readonly carrierRepo: Repository<Carrier>,
    @InjectRepository(PortAirport)
    private readonly portAirportRepo: Repository<PortAirport>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async create(data: Partial<Job>) {
    const missing: string[] = [];

    // required party refs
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
    if (data.notify_party_id) {
      const n = await this.partyRepo.findOne({
        where: { party_id: data.notify_party_id },
      });
      if (!n) missing.push(`notify_party_id ${data.notify_party_id} not found`);
    }

    // carrier
    if (data.carrier_id) {
      const carrier = await this.carrierRepo.findOne({
        where: { carrier_id: data.carrier_id },
      });
      if (!carrier) missing.push(`carrier_id ${data.carrier_id} not found`);
    }

    // ports
    const portChecks: Array<[string, string]> = [
      ['origin_port_id', data.origin_port_id],
      ['destination_port_id', data.destination_port_id],
      ['loading_port_id', data.loading_port_id],
      ['discharge_port_id', data.discharge_port_id],
    ];
    for (const [name, id] of portChecks) {
      if (id) {
        const p = await this.portAirportRepo.findOne({
          where: { port_id: id },
        });
        if (!p) missing.push(`${name} ${id} not found`);
      }
    }

    if (missing.length > 0) {
      throw new BadRequestException(missing);
    }

    const job = await this.jobRepo.save(this.jobRepo.create(data));

    return {
      success: true,
      data: job,
      message: 'Job created successfully',
    };
  }

  async findAll(
    options: { page?: number; limit?: number; search?: string } = {},
  ) {
    const { page = 1, limit = 10, search } = options;
    const skip = (page - 1) * limit;

    const queryBuilder = this.jobRepo
      .createQueryBuilder('job')
      .leftJoinAndSelect('job.shipper', 'shipper')
      .leftJoinAndSelect('job.consignee', 'consignee')
      .leftJoinAndSelect('job.notify_party', 'notify_party')
      .leftJoinAndSelect('job.carrier', 'carrier')
      .leftJoinAndSelect('job.origin_port', 'origin_port')
      .leftJoinAndSelect('job.destination_port', 'destination_port')
      .leftJoinAndSelect('job.loading_port', 'loading_port')
      .leftJoinAndSelect('job.discharge_port', 'discharge_port')
      .leftJoinAndSelect('job.sales_person', 'sales_person')
      .leftJoinAndSelect('job.master_awbs', 'master_awbs')
      .leftJoinAndSelect('job.house_awbs', 'house_awbs')
      .leftJoinAndSelect('house_awbs.shipper', 'house_shipper')
      .leftJoinAndSelect('house_awbs.consignee', 'house_consignee')
      .orderBy('job.created_date', 'DESC');

    if (search) {
      queryBuilder.where('job.job_number ILIKE :search', {
        search: `%${search}%`,
      });
    }

    const [jobs, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    const totalPages = Math.ceil(total / limit);

    return {
      success: true,
      data: {
        data: jobs,
        total,
        page,
        limit,
        totalPages,
      },
      message: 'Jobs retrieved successfully',
    };
  }

  async findById(job_id: string) {
    const job = await this.jobRepo.findOne({
      where: { job_id },
      relations: [
        'shipper',
        'consignee',
        'notify_party',
        'carrier',
        'origin_port',
        'destination_port',
        'loading_port',
        'discharge_port',
        'sales_person',
      ],
    });

    if (!job) {
      throw new NotFoundException(`Job with ID ${job_id} not found`);
    }

    return {
      success: true,
      data: job,
      message: 'Job retrieved successfully',
    };
  }

  async search(opts: {
    job_id?: number;
    job_number?: string;
    status?: any;
    job_type?: any;
    shipper_id?: number;
    consignee_id?: number;
    job_date_from?: Date;
    job_date_to?: Date;
    page?: number;
    page_size?: number;
    sort_by?: string;
    sort_dir?: 'ASC' | 'DESC';
  }) {
    const qb = this.jobRepo.createQueryBuilder('job');

    if (opts.job_number) {
      const matchMode = (opts as any).job_number_match || 'contains';
      if (matchMode === 'exact') {
        qb.andWhere('job.job_number = :job_number', {
          job_number: opts.job_number,
        });
      } else if (matchMode === 'startsWith') {
        qb.andWhere('job.job_number ILIKE :job_number', {
          job_number: `${opts.job_number}%`,
        });
      } else {
        qb.andWhere('job.job_number ILIKE :job_number', {
          job_number: `%${opts.job_number}%`,
        });
      }
    }

    if (opts.status) {
      qb.andWhere('job.status = :status', { status: opts.status });
    }
    if (opts.job_type) {
      qb.andWhere('job.job_type = :job_type', { job_type: opts.job_type });
    }
    if (opts.shipper_id) {
      qb.andWhere('job.shipper_id = :shipper_id', {
        shipper_id: opts.shipper_id,
      });
    }
    if (opts.consignee_id) {
      qb.andWhere('job.consignee_id = :consignee_id', {
        consignee_id: opts.consignee_id,
      });
    }
    if (opts.job_date_from) {
      qb.andWhere('job.job_date >= :job_date_from', {
        job_date_from: opts.job_date_from,
      });
    }
    if (opts.job_date_to) {
      qb.andWhere('job.job_date <= :job_date_to', {
        job_date_to: opts.job_date_to,
      });
    }

    // Add joins
    qb.leftJoinAndSelect('job.shipper', 'shipper');
    qb.leftJoinAndSelect('job.consignee', 'consignee');
    qb.leftJoinAndSelect('job.notify_party', 'notify_party');
    qb.leftJoinAndSelect('job.carrier', 'carrier');
    qb.leftJoinAndSelect('job.origin_port', 'origin_port');
    qb.leftJoinAndSelect('job.destination_port', 'destination_port');
    qb.leftJoinAndSelect('job.loading_port', 'loading_port');
    qb.leftJoinAndSelect('job.discharge_port', 'discharge_port');
    qb.leftJoinAndSelect('job.sales_person', 'sales_person');

    // Sorting
    const sortBy = opts.sort_by || 'job_date';
    const sortDir = opts.sort_dir || 'DESC';
    qb.orderBy(`job.${sortBy}`, sortDir);

    // Pagination
    const page = opts.page || 1;
    const pageSize = opts.page_size || 25;
    const skip = (page - 1) * pageSize;
    qb.skip(skip).take(pageSize);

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
