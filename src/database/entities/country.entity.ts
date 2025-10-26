import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('countries')
export class Country {
  @PrimaryGeneratedColumn('uuid')
  country_id: string;

  @Column({ unique: true })
  country_name: string;

  @Column({ unique: true, length: 3 })
  country_code?: string;

  @Column({ nullable: true })
  capital: string;

  @Column({ nullable: true })
  currency: string;

  @Column({ nullable: true })
  language: string;

  @Column({ default: true })
  is_active: boolean;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_date: Date;
}
