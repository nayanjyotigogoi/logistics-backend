import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  HouseAWB,
  Job,
  MasterAWB,
  Party,
  Item,
  Commodity,
} from '../../database/entities';
import { HouseAwbsService } from './house-awbs.service';
import { HouseAwbsController } from './house-awbs.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      HouseAWB,
      Job,
      MasterAWB,
      Party,
      Item,
      Commodity,
    ]),
  ],
  controllers: [HouseAwbsController],
  providers: [HouseAwbsService],
  exports: [HouseAwbsService],
})
export class HouseAwbsModule {}
