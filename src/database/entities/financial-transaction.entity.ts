import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { CostCenter } from './cost-center.entity';
import { TransactionType, ReferenceType } from './enums';

@Entity('financial_transactions')
export class FinancialTransaction {
  @PrimaryGeneratedColumn('uuid')
  transaction_id: string;

  @ManyToOne(() => CostCenter)
  @JoinColumn({
    name: 'cost_center_id',
    referencedColumnName: 'cost_center_id',
  })
  cost_center: CostCenter;

  @Column({ type: 'uuid' })
  cost_center_id: string;

  @Column({ type: 'enum', enum: TransactionType })
  transaction_type: TransactionType;

  @Column()
  description: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: string;

  @Column()
  currency: string;

  @Column({ type: 'timestamp' })
  transaction_date: Date;

  @Column({ type: 'enum', enum: ReferenceType, nullable: true })
  reference_type: ReferenceType;

  @Column({ nullable: true })
  reference_id: number;

  @Column({ default: false })
  is_provisional: boolean;

  @Column({ default: true })
  is_active: boolean;
}
