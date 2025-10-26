import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Country } from './country.entity';

@Entity('cities')
export class City {
  @PrimaryGeneratedColumn('uuid')
  city_id: string;

  @Column({ unique: true })
  city_name: string;

  @Column({ unique: true })
  city_code: string;

  @ManyToOne(() => Country)
  @JoinColumn({ name: 'country_id', referencedColumnName: 'country_id' })
  country: Country;

  @Column({ type: 'uuid' })
  country_id: string;

  @Column({ default: true })
  is_active: boolean;
}
