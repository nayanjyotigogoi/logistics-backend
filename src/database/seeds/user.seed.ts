import { DataSource } from 'typeorm';
import { User, UserRole, UserStatus } from '../entities/user.entity';

export class UserSeed {
  public async run(dataSource: DataSource): Promise<void> {
    const userRepository = dataSource.getRepository(User);

    // Check if admin user already exists
    const existingAdmin = await userRepository.findOne({
      where: { email: 'admin@logistic.com' },
    });

    if (!existingAdmin) {
      const adminUser = userRepository.create({
        email: 'admin@logistic.com',
        password: 'admin123',
        firstName: 'Admin',
        lastName: 'User',
        phone: '+1234567890',
        role: UserRole.ADMIN,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        address: '123 Admin Street',
        city: 'Admin City',
        country: 'Admin Country',
        postalCode: '12345',
      });

      await userRepository.save(adminUser);
      console.log('Admin user created successfully');
    }

    // Check if management user already exists
    const existingManagement = await userRepository.findOne({
      where: { email: 'management@logistic.com' },
    });

    if (!existingManagement) {
      const managementUser = userRepository.create({
        email: 'management@logistic.com',
        password: 'management123',
        firstName: 'Management',
        lastName: 'User',
        phone: '+1234567891',
        role: UserRole.MANAGEMENT,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        address: '123 Management Street',
        city: 'Management City',
        country: 'Management Country',
        postalCode: '12346',
      });

      await userRepository.save(managementUser);
      console.log('Management user created successfully');
    }

    // Check if finance user already exists
    const existingFinance = await userRepository.findOne({
      where: { email: 'finance@logistic.com' },
    });

    if (!existingFinance) {
      const financeUser = userRepository.create({
        email: 'finance@logistic.com',
        password: 'finance123',
        firstName: 'Finance',
        lastName: 'User',
        phone: '+1234567891',
        role: UserRole.FINANCE,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        address: '456 Finance Avenue',
        city: 'Finance City',
        country: 'Finance Country',
        postalCode: '54321',
      });

      await userRepository.save(financeUser);
      console.log('Finance user created successfully');
    }

    // Check if operations user already exists
    const existingOperations = await userRepository.findOne({
      where: { email: 'operations@logistic.com' },
    });

    if (!existingOperations) {
      const operationsUser = userRepository.create({
        email: 'operations@logistic.com',
        password: 'operations123',
        firstName: 'Operations',
        lastName: 'User',
        phone: '+1234567892',
        role: UserRole.OPERATIONS,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        address: '789 Operations Road',
        city: 'Operations City',
        country: 'Operations Country',
        postalCode: '67890',
      });

      await userRepository.save(operationsUser);
      console.log('Operations user created successfully');
    }

    // Check if accounts user already exists
    const existingAccounts = await userRepository.findOne({
      where: { email: 'accounts@logistic.com' },
    });

    if (!existingAccounts) {
      const accountsUser = userRepository.create({
        email: 'accounts@logistic.com',
        password: 'accounts123',
        firstName: 'Accounts',
        lastName: 'User',
        phone: '+1234567893',
        role: UserRole.ACCOUNTS,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        address: '321 Accounts Lane',
        city: 'Accounts City',
        country: 'Accounts Country',
        postalCode: '09876',
      });

      await userRepository.save(accountsUser);
      console.log('Accounts user created successfully');
    }

    // Check if customer user already exists
    const existingCustomer = await userRepository.findOne({
      where: { email: 'customer@logistic.com' },
    });

    if (!existingCustomer) {
      const customerUser = userRepository.create({
        email: 'customer@logistic.com',
        password: 'customer123',
        firstName: 'Customer',
        lastName: 'User',
        phone: '+1234567894',
        role: UserRole.CUSTOMER,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        address: '654 Customer Street',
        city: 'Customer City',
        country: 'Customer Country',
        postalCode: '11223',
      });

      await userRepository.save(customerUser);
      console.log('Customer user created successfully');
    }
  }
}
