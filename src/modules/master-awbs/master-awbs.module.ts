import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MasterAWB, Job, Carrier, HouseAWB } from '../../database/entities';
import { MasterAwbsService } from './master-awbs.service';
import { MasterAwbsController } from './master-awbs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MasterAWB, Job, Carrier, HouseAWB])],
  controllers: [MasterAwbsController],
  providers: [MasterAwbsService],
  exports: [MasterAwbsService],
})
export class MasterAwbsModule {}
