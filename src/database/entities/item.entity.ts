import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Commodity } from './commodity.entity';
import { HouseAWB } from './house-awb.entity';
import { MasterAWB } from './master-awb.entity';

@Entity('items')
export class Item {
  @PrimaryGeneratedColumn('uuid')
  item_id: string;

  @ManyToOne(() => Commodity)
  @JoinColumn({ name: 'commodity_id', referencedColumnName: 'commodity_id' })
  commodity: Commodity;

  @Column({ type: 'uuid' })
  commodity_id: string;

  @ManyToOne(() => HouseAWB, (houseAWB) => houseAWB.items)
  @JoinColumn({ name: 'house_awb_id', referencedColumnName: 'house_id' })
  house_awb: HouseAWB;

  @Column({ type: 'uuid' })
  house_awb_id: string;

  @ManyToOne(() => MasterAWB)
  @JoinColumn({ name: 'master_awb_id', referencedColumnName: 'master_id' })
  master_awb: MasterAWB;

  @Column({ type: 'uuid', nullable: true })
  master_awb_id: string;

  @Column()
  description: string;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 3,
    transformer: { from: (v) => parseFloat(v), to: (v) => v },
  })
  quantity: number;

  @Column()
  unit: string;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 3,
    nullable: true,
    transformer: { from: (v) => (v ? parseFloat(v) : null), to: (v) => v },
  })
  volume: number;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 3,
    nullable: true,
    transformer: { from: (v) => (v ? parseFloat(v) : null), to: (v) => v },
  })
  weight: number;

  @Column({ type: 'int', nullable: true })
  package_count: number;

  @Column({ nullable: true })
  package_type: string;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
    transformer: { from: (v) => (v ? parseFloat(v) : null), to: (v) => v },
  })
  value: number;

  @Column({ nullable: true })
  currency: string;

  @Column({ default: true })
  is_active: boolean;
}
