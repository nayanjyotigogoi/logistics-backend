import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Job } from './job.entity';
import { Party } from './party.entity';
import { InvoiceType, InvoiceStatus } from './enums';

@Entity('invoices')
export class Invoice {
  @PrimaryGeneratedColumn('increment')
  invoice_id: number;

  @Column({ unique: true })
  invoice_number: string;

  @Column({ type: 'enum', enum: InvoiceType })
  invoice_type: InvoiceType;

  @ManyToOne(() => Job, (job) => job.invoices)
  @JoinColumn({ name: 'job_id', referencedColumnName: 'job_id' })
  job: Job;

  @Column()
  job_id: number;

  @ManyToOne(() => Party)
  @JoinColumn({ name: 'party_id', referencedColumnName: 'party_id' })
  party: Party;

  @Column()
  party_id: number;

  @Column({ type: 'timestamp' })
  invoice_date: Date;

  @Column({ type: 'timestamp' })
  due_date: Date;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  subtotal: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  tax_amount: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  tds_amount: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  total_amount: string;

  @Column()
  currency: string;

  @Column({ type: 'decimal', precision: 10, scale: 4, default: 1 })
  exchange_rate: string;

  @Column({ type: 'enum', enum: InvoiceStatus, default: InvoiceStatus.DRAFT })
  status: InvoiceStatus;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_date: Date;

  @Column({ type: 'timestamp', nullable: true })
  confirmed_date: Date;

  @Column({ default: true })
  is_active: boolean;
}
