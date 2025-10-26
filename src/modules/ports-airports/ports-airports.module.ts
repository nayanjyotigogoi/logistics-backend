import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PortAirport } from '../../database/entities';
import { PortsAirportsService } from './ports-airports.service';
import { PortsAirportsController } from './ports-airports.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PortAirport])],
  controllers: [PortsAirportsController],
  providers: [PortsAirportsService],
  exports: [PortsAirportsService],
})
export class PortsAirportsModule {}
