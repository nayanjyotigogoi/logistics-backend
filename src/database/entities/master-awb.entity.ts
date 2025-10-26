import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Job } from './job.entity';
import { Carrier } from './carrier.entity';
import { AWBStatus } from './enums';

@Entity('master_awbs')
export class MasterAWB {
  @PrimaryGeneratedColumn('uuid')
  master_id: string;

  @Column({ unique: true })
  master_number: string;

  @ManyToOne(() => Job, (job) => job.master_awbs)
  @JoinColumn({ name: 'job_id', referencedColumnName: 'job_id' })
  job: Job;

  @Column({ type: 'uuid' })
  job_id: string;

  @ManyToOne(() => Carrier)
  @JoinColumn({ name: 'carrier_id', referencedColumnName: 'carrier_id' })
  carrier: Carrier;

  @Column({ type: 'uuid' })
  carrier_id: string;

  @Column({ type: 'timestamp' })
  issue_date: Date;

  @Column({ type: 'enum', enum: AWBStatus, default: AWBStatus.DRAFT })
  status: AWBStatus;

  @Column({ default: true })
  is_active: boolean;
}
