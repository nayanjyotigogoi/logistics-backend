import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { City } from './city.entity';
import { PortOrAirportType } from './enums';

@Entity('ports_airports')
export class PortAirport {
  @PrimaryGeneratedColumn('uuid')
  port_id: string;

  @Column({ unique: true })
  port_name: string;

  @Column({ unique: true })
  port_code: string;

  @Column({ type: 'enum', enum: PortOrAirportType })
  type: PortOrAirportType;

  @ManyToOne(() => City)
  @JoinColumn({ name: 'city_id', referencedColumnName: 'city_id' })
  city: City;

  @Column({ type: 'uuid' })
  city_id: string;

  @Column({ default: true })
  is_active: boolean;
}
