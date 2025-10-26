import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Invoice } from './invoice.entity';

@Entity('invoice_lines')
export class InvoiceLine {
  @PrimaryGeneratedColumn('increment')
  line_id: number;

  @ManyToOne(() => Invoice)
  @JoinColumn({ name: 'invoice_id', referencedColumnName: 'invoice_id' })
  invoice: Invoice;

  @Column()
  invoice_id: number;

  @Column()
  description: string;

  @Column({ type: 'decimal', precision: 15, scale: 3 })
  quantity: string;

  @Column()
  unit: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  rate: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: string;

  @Column({ nullable: true })
  charge_code: string;

  @Column({ default: true })
  is_active: boolean;
}
