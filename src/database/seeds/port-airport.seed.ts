import { DataSource } from 'typeorm';
import { PortAirport } from '../entities/port-airport.entity';
import { PortOrAirportType } from '../entities/enums';
import { City } from '../entities/city.entity';

export class PortAirportSeed {
  public async run(dataSource: DataSource): Promise<void> {
    const portRepository = dataSource.getRepository(PortAirport);
    const cityRepository = dataSource.getRepository(City);

    // Get cities first
    const nyc = await cityRepository.findOne({ where: { city_code: 'NYC' } });
    const lax = await cityRepository.findOne({ where: { city_code: 'LAX' } });
    const chi = await cityRepository.findOne({ where: { city_code: 'CHI' } });
    const lon = await cityRepository.findOne({ where: { city_code: 'LON' } });
    const ber = await cityRepository.findOne({ where: { city_code: 'BER' } });
    const par = await cityRepository.findOne({ where: { city_code: 'PAR' } });
    const tyo = await cityRepository.findOne({ where: { city_code: 'TYO' } });

    if (!nyc || !lax || !chi || !lon || !ber || !par || !tyo) {
      console.log('⚠️  Cities not found. Please run city seed first.');
      return;
    }

    const ports = [
      // Airports
      {
        port_name: 'John F. Kennedy International Airport',
        port_code: 'JFK',
        type: PortOrAirportType.AIRPORT,
        city_id: nyc.city_id,
        is_active: true,
      },
      {
        port_name: 'Los Angeles International Airport',
        port_code: 'LAX',
        type: PortOrAirportType.AIRPORT,
        city_id: lax.city_id,
        is_active: true,
      },
      {
        port_name: "O'Hare International Airport",
        port_code: 'ORD',
        type: PortOrAirportType.AIRPORT,
        city_id: chi.city_id,
        is_active: true,
      },
      {
        port_name: 'Heathrow Airport',
        port_code: 'LHR',
        type: PortOrAirportType.AIRPORT,
        city_id: lon.city_id,
        is_active: true,
      },
      {
        port_name: 'Berlin Brandenburg Airport',
        port_code: 'BER',
        type: PortOrAirportType.AIRPORT,
        city_id: ber.city_id,
        is_active: true,
      },
      {
        port_name: 'Charles de Gaulle Airport',
        port_code: 'CDG',
        type: PortOrAirportType.AIRPORT,
        city_id: par.city_id,
        is_active: true,
      },
      {
        port_name: 'Narita International Airport',
        port_code: 'NRT',
        type: PortOrAirportType.AIRPORT,
        city_id: tyo.city_id,
        is_active: true,
      },
      // Seaports
      {
        port_name: 'Port of New York and New Jersey',
        port_code: 'USNYC',
        type: PortOrAirportType.PORT,
        city_id: nyc.city_id,
        is_active: true,
      },
      {
        port_name: 'Port of Los Angeles',
        port_code: 'USLAX',
        type: PortOrAirportType.PORT,
        city_id: lax.city_id,
        is_active: true,
      },
      {
        port_name: 'Port of London',
        port_code: 'GBLON',
        type: PortOrAirportType.PORT,
        city_id: lon.city_id,
        is_active: true,
      },
      {
        port_name: 'Port of Hamburg',
        port_code: 'DEHAM',
        type: PortOrAirportType.PORT,
        city_id: ber.city_id,
        is_active: true,
      },
      {
        port_name: 'Port of Le Havre',
        port_code: 'FRLEH',
        type: PortOrAirportType.PORT,
        city_id: par.city_id,
        is_active: true,
      },
      {
        port_name: 'Port of Tokyo',
        port_code: 'JPTYO',
        type: PortOrAirportType.PORT,
        city_id: tyo.city_id,
        is_active: true,
      },
    ];

    let createdCount = 0;
    let skippedCount = 0;

    for (const portData of ports) {
      try {
        const existingPort = await portRepository.findOne({
          where: { port_code: portData.port_code },
        });

        if (!existingPort) {
          const port = portRepository.create(portData);
          await portRepository.save(port);
          console.log(
            `✅ Port/Airport ${portData.port_name} (${portData.port_code}) created successfully`,
          );
          createdCount++;
        } else {
          console.log(
            `⏭️  Port/Airport ${portData.port_name} (${portData.port_code}) already exists, skipping`,
          );
          skippedCount++;
        }
      } catch (error) {
        console.error(
          `❌ Error creating port/airport ${portData.port_name}:`,
          error,
        );
      }
    }

    console.log(
      `📊 Port/Airport seeding completed: ${createdCount} created, ${skippedCount} skipped`,
    );
  }
}
