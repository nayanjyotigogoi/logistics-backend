# Logistics Backend

A clean, modular NestJS backend for logistics management system.

## 📁 Project Structure

```
logistics-backend/
├── src/
│   ├── modules/              # Feature modules (domain-driven design)
│   │   ├── auth/            # Authentication & authorization
│   │   ├── users/           # User management
│   │   ├── jobs/            # Job management
│   │   ├── house-awbs/      # House air waybills
│   │   ├── master-awbs/     # Master air waybills
│   │   ├── countries/       # Country master data
│   │   ├── cities/          # City master data
│   │   ├── ports-airports/  # Ports & airports
│   │   ├── carriers/        # Carrier information
│   │   ├── commodities/     # Commodity types
│   │   ├── parties/         # Business parties (shippers, consignees, etc.)
│   │   ├── items/           # Shipment items
│   │   ├── cost-centers/    # Cost center management
│   │   ├── financial-transactions/ # Financial tracking
│   │   └── common/          # Shared utilities
│   ├── common/              # Global decorators, guards, filters, pipes
│   ├── config/              # Configuration files
│   ├── database/            # Entities, migrations, seeds
│   ├── app.module.ts        # Root module
│   └── main.ts              # Application entry point
├── docker/                  # Docker configuration
├── scripts/                 # Utility scripts
└── package.json

```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation
```bash
npm install
```

### Environment Setup
Create a `.env` file based on `env.example`:
```bash
cp env.example .env
```

### Database Setup
```bash
# Run migrations
npm run migration:run

# Seed database
npm run seed:run
```

### Development
```bash
npm run start:dev
```

### Build
```bash
npm run build
```

### Production
```bash
npm run start:prod
```

## 📡 API Endpoints

All API routes are prefixed with `/api/v1`

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration

### Jobs
- `POST /master/jobs` - Create job
- `GET /master/jobs` - List jobs
- `GET /master/jobs/:id` - Get job by ID
- `GET /master/jobs/search` - Search jobs

### House AWBs
- `POST /master/house-awbs` - Create house AWB
- `GET /master/house-awbs` - List house AWBs
- `GET /master/house-awbs/:id` - Get house AWB
- `GET /master/house-awbs/search` - Search house AWBs

### Master AWBs
- `POST /master/master-awbs` - Create master AWB
- `GET /master/master-awbs` - List master AWBs
- `GET /master/master-awbs/:id` - Get master AWB
- `GET /master/master-awbs/search` - Search master AWBs

### Master Data
Similar CRUD endpoints available for:
- Countries (`/master/countries`)
- Cities (`/master/cities`)
- Ports/Airports (`/master/ports-airports`)
- Carriers (`/master/carriers`)
- Commodities (`/master/commodities`)
- Parties (`/master/parties`)
- Items (`/master/items`)
- Cost Centers (`/master/cost-centers`)
- Financial Transactions (`/master/financial-transactions`)

## 🏗️ Architecture

### Module Structure
Each domain module follows this pattern:
```
module-name/
├── module-name.module.ts      # Module definition
├── module-name.controller.ts  # API endpoints
├── module-name.service.ts     # Business logic
└── dto/                       # Data transfer objects
    ├── create-*.dto.ts
    └── *-search.dto.ts
```

### Database
- ORM: TypeORM
- Database: PostgreSQL
- Migrations: Located in `src/database/migrations`
- Seeds: Located in `src/database/seeds`

## 🔒 Security
- JWT-based authentication
- Role-based access control (RBAC)
- Guards for protected routes
- Input validation using class-validator

## 🧪 Testing
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Docker Support
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down
```

## 🛠️ Scripts
- `npm run migration:generate` - Generate new migration
- `npm run migration:run` - Run pending migrations
- `npm run migration:revert` - Revert last migration
- `npm run seed:run` - Run database seeds

## 📝 License
MIT

