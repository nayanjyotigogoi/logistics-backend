import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Job } from './job.entity';
import { MasterAWB } from './master-awb.entity';
import { Party } from './party.entity';
import { Item } from './item.entity';
import { AWBStatus } from './enums';

@Entity('house_awbs')
export class HouseAWB {
  @PrimaryGeneratedColumn('uuid')
  house_id: string;

  @Column({ unique: true })
  house_number: string;

  @ManyToOne(() => Job, (job) => job.house_awbs)
  @JoinColumn({ name: 'job_id', referencedColumnName: 'job_id' })
  job: Job;

  @Column({ type: 'uuid' })
  job_id: string;

  @ManyToOne(() => MasterAWB)
  @JoinColumn({ name: 'master_id', referencedColumnName: 'master_id' })
  master_awb: MasterAWB;

  @Column({ type: 'uuid', nullable: true })
  master_id?: string;

  @ManyToOne(() => Party)
  @JoinColumn({ name: 'shipper_id', referencedColumnName: 'party_id' })
  shipper: Party;

  @Column({ type: 'uuid' })
  shipper_id: string;

  @ManyToOne(() => Party)
  @JoinColumn({ name: 'consignee_id', referencedColumnName: 'party_id' })
  consignee: Party;

  @Column({ type: 'uuid' })
  consignee_id: string;

  @Column({ type: 'timestamp' })
  issue_date: Date;

  @Column({ type: 'enum', enum: AWBStatus, default: AWBStatus.DRAFT })
  status: AWBStatus;

  @Column({ default: true })
  is_active: boolean;

  // One-to-Many relationships
  @OneToMany(() => Item, (item) => item.house_awb)
  items: Item[];
}
