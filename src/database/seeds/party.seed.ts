import { DataSource } from 'typeorm';
import { Party } from '../entities/party.entity';
import { PartyType } from '../entities/enums';

export class PartySeed {
  public async run(dataSource: DataSource): Promise<void> {
    const partyRepository = dataSource.getRepository(Party);

    const parties = [
      {
        name: 'ABC Trading Company',
        short_name: 'ABC001',
        type: PartyType.SHIPPER,
        contact_person: 'John Smith',
        email: 'john@abctrading.com',
        phone: '+1-555-0101',
        billing_address: '123 Business Street, New York, USA 10001',
        is_active: true,
      },
      {
        name: 'XYZ Importers Ltd',
        short_name: 'XYZ001',
        type: PartyType.CONSIGNEE,
        contact_person: 'Jane Doe',
        email: 'jane@xyzimporters.com',
        phone: '+1-555-0102',
        billing_address: '456 Commerce Avenue, Los Angeles, USA 90001',
        is_active: true,
      },
      {
        name: 'Global Freight Solutions',
        short_name: 'GFS001',
        type: PartyType.SHIPPER,
        contact_person: 'Mike Johnson',
        email: 'mike@globalfreight.com',
        phone: '+1-555-0103',
        billing_address: '789 Logistics Boulevard, Chicago, USA 60601',
        is_active: true,
      },
      {
        name: 'European Distribution Co',
        short_name: 'EDC001',
        type: PartyType.CONSIGNEE,
        contact_person: 'Sarah Wilson',
        email: 'sarah@eurodist.com',
        phone: '+44-20-7946-0958',
        billing_address: '10 Downing Street, London, UK SW1A 2AA',
        is_active: true,
      },
      {
        name: 'Asian Trading Partners',
        short_name: 'ATP001',
        type: PartyType.SHIPPER,
        contact_person: 'Chen Wei',
        email: 'chen@asiantrading.com',
        phone: '+86-10-1234-5678',
        billing_address: '88 Financial District, Shanghai, China 200000',
        is_active: true,
      },
      {
        name: 'Ocean Cargo Services',
        short_name: 'OCS001',
        type: PartyType.CARRIER,
        contact_person: 'David Brown',
        email: 'david@oceancargo.com',
        phone: '+1-555-0104',
        billing_address: '321 Harbor Drive, Miami, USA 33101',
        is_active: true,
      },
    ];

    for (const partyData of parties) {
      const existingParty = await partyRepository.findOne({
        where: { short_name: partyData.short_name },
      });

      if (!existingParty) {
        const party = partyRepository.create(partyData);
        await partyRepository.save(party);
        console.log(`Party ${partyData.name} created successfully`);
      }
    }
  }
}
