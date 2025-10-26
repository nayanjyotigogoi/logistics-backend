import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Party } from './party.entity';
import { Carrier } from './carrier.entity';
import { PortAirport } from './port-airport.entity';
import { User } from './user.entity';
import { HouseAWB } from './house-awb.entity';
import { MasterAWB } from './master-awb.entity';
import { Invoice } from './invoice.entity';
import { CostCenter } from './cost-center.entity';
import { JobType, JobStatus } from './enums';

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn('uuid')
  job_id: string;

  @Column({ unique: true })
  job_number: string;

  @Column({ type: 'enum', enum: JobType })
  job_type: JobType;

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

  @ManyToOne(() => Party)
  @JoinColumn({ name: 'notify_party_id', referencedColumnName: 'party_id' })
  notify_party: Party;

  @Column({ type: 'uuid', nullable: true })
  notify_party_id: string | null;

  @ManyToOne(() => Carrier)
  @JoinColumn({ name: 'carrier_id', referencedColumnName: 'carrier_id' })
  carrier: Carrier;

  @Column({ type: 'uuid' })
  carrier_id: string;

  @ManyToOne(() => PortAirport)
  @JoinColumn({ name: 'origin_port_id', referencedColumnName: 'port_id' })
  origin_port: PortAirport;

  @Column({ type: 'uuid' })
  origin_port_id: string;

  @ManyToOne(() => PortAirport)
  @JoinColumn({ name: 'destination_port_id', referencedColumnName: 'port_id' })
  destination_port: PortAirport;

  @Column({ type: 'uuid' })
  destination_port_id: string;

  @ManyToOne(() => PortAirport)
  @JoinColumn({ name: 'loading_port_id', referencedColumnName: 'port_id' })
  loading_port: PortAirport;

  @Column({ type: 'uuid', nullable: true })
  loading_port_id: string | null;

  @ManyToOne(() => PortAirport)
  @JoinColumn({ name: 'discharge_port_id', referencedColumnName: 'port_id' })
  discharge_port: PortAirport;

  @Column({ type: 'uuid', nullable: true })
  discharge_port_id: string | null;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'sales_person_id', referencedColumnName: 'id' })
  sales_person: User;

  @Column({ type: 'uuid', nullable: true })
  sales_person_id: string;

  @Column({ type: 'timestamp' })
  job_date: Date;

  @Column({ type: 'enum', enum: JobStatus, default: JobStatus.OPEN })
  status: JobStatus;

  @Column({ type: 'decimal', precision: 15, scale: 3, nullable: true })
  gross_weight: string;

  @Column({ type: 'decimal', precision: 15, scale: 3, nullable: true })
  chargeable_weight: string;

  @Column({ type: 'int', nullable: true })
  package_count: number;

  @Column({ type: 'timestamp', nullable: true })
  eta: Date;

  @Column({ type: 'timestamp', nullable: true })
  etd: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_date: Date;

  @Column({ type: 'timestamp', nullable: true })
  closed_date: Date;

  @Column({ default: true })
  is_active: boolean;

  // One-to-Many relationships

  @OneToMany(() => HouseAWB, (houseAWB) => houseAWB.job)
  house_awbs?: HouseAWB[];

  @OneToMany(() => MasterAWB, (masterAWB) => masterAWB.job)
  master_awbs?: MasterAWB[];

  @OneToMany(() => Invoice, (invoice) => invoice.job)
  invoices?: Invoice[];

  @OneToMany(() => CostCenter, (costCenter) => costCenter.job)
  cost_centers?: CostCenter[];
}
