import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Job } from './job.entity';
import { CostCenterStatus } from './enums';

@Entity('cost_centers')
export class CostCenter {
  @PrimaryGeneratedColumn('uuid')
  cost_center_id: string;

  @Column({ unique: true })
  cost_center_code: string;

  @ManyToOne(() => Job, (job) => job.cost_centers)
  @JoinColumn({ name: 'job_id', referencedColumnName: 'job_id' })
  job: Job;

  @Column({ type: 'uuid' })
  job_id: string;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    default: 0,
    transformer: { from: (v) => parseFloat(v), to: (v) => v },
  })
  estimated_income: number;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    default: 0,
    transformer: { from: (v) => parseFloat(v), to: (v) => v },
  })
  actual_income: number;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    default: 0,
    transformer: { from: (v) => parseFloat(v), to: (v) => v },
  })
  estimated_expense: number;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    default: 0,
    transformer: { from: (v) => parseFloat(v), to: (v) => v },
  })
  actual_expense: number;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    default: 0,
    transformer: { from: (v) => parseFloat(v), to: (v) => v },
  })
  margin: number;

  @Column({
    type: 'enum',
    enum: CostCenterStatus,
    default: CostCenterStatus.PROVISIONAL,
  })
  status: CostCenterStatus;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_date: Date;

  @Column({ default: true })
  is_active: boolean;
}
