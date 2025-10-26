import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
// import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';

// Config imports
import databaseConfig from './config/database.config';
import jwtConfig from './config/jwt.config';
import appConfig from './config/app.config';

// Module imports
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CommonModule } from './modules/common/common.module';

// Domain-specific modules
import { JobsModule } from './modules/jobs/jobs.module';
import { HouseAwbsModule } from './modules/house-awbs/house-awbs.module';
import { MasterAwbsModule } from './modules/master-awbs/master-awbs.module';
import { CountriesModule } from './modules/countries/countries.module';
import { CitiesModule } from './modules/cities/cities.module';
import { PortsAirportsModule } from './modules/ports-airports/ports-airports.module';
import { CarriersModule } from './modules/carriers/carriers.module';
import { CommoditiesModule } from './modules/commodities/commodities.module';
import { PartiesModule } from './modules/parties/parties.module';
import { ItemsModule } from './modules/items/items.module';
import { CostCentersModule } from './modules/cost-centers/cost-centers.module';
import { FinancialTransactionsModule } from './modules/financial-transactions/financial-transactions.module';

// Guards
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, jwtConfig, appConfig],
      envFilePath: ['.env.local', '.env'],
    }),

    // Database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        ...configService.get('database'),
      }),
      inject: [ConfigService],
    }),

    // Rate limiting - temporarily disabled
    // ThrottlerModule.forRootAsync({
    //   imports: [ConfigModule],
    //   useFactory: (configService: ConfigService) => [
    //     {
    //       ttl: configService.get<number>('app.rateLimitTtl') * 1000,
    //       limit: configService.get<number>('app.rateLimitLimit'),
    //     },
    //   ],
    //   inject: [ConfigService],
    // }),

    // Feature modules
    AuthModule,
    UsersModule,
    CommonModule,

    // Domain-specific modules
    JobsModule,
    HouseAwbsModule,
    MasterAwbsModule,
    CountriesModule,
    CitiesModule,
    PortsAirportsModule,
    CarriersModule,
    CommoditiesModule,
    PartiesModule,
    ItemsModule,
    CostCentersModule,
    FinancialTransactionsModule,
  ],
  providers: [
    // {
    //   provide: APP_GUARD,
    //   useClass: ThrottlerGuard,
    // },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
