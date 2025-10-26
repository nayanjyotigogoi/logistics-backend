# OpenAPI / Swagger Documentation Guide

This guide explains how to access, generate, and use the OpenAPI specification for the Logistics Backend API.

---

## 📡 **Access API Documentation**

### **Method 1: Live Documentation (Recommended)**

Start the backend server:
```bash
cd logistics-backend
npm run start:dev
```

Access the documentation:
- **Swagger UI**: http://localhost:3000/api/docs
- **JSON Format**: http://localhost:3000/api/docs-json
- **YAML Format**: Download from Swagger UI

---

## 🔧 **Generate OpenAPI Files**

### **Quick Export (Recommended)**
Generates JSON & YAML and copies to frontend:

```bash
cd logistics-backend
npm run swagger:export
```

This will create:
- `logistics-backend/openapi.json` - Backend copy
- `logistics-backend/openapi.yaml` - YAML version
- `logistics-frontend/api-docs/openapi.json` - Frontend copy

### **Generate YAML Only**
```bash
npm run swagger:generate
```

---

## 🎯 **Generate Frontend API Client**

### **For TypeScript/Axios (Recommended)**

```bash
cd logistics-frontend

# Install generator (if not already installed)
npm install --save-dev openapi-typescript-codegen

# Generate client from running backend
npx openapi-typescript-codegen \
  --input http://localhost:3000/api/docs-json \
  --output ./src/api/generated \
  --client axios

# OR from local file
npx openapi-typescript-codegen \
  --input ./api-docs/openapi.json \
  --output ./src/api/generated \
  --client axios
```

### **For RTK Query (Current Setup)**

```bash
cd logistics-frontend

# Install generator
npm install --save-dev @rtk-query/codegen-openapi

# Generate RTK Query endpoints
npx @rtk-query/codegen-openapi \
  openapi-config.yaml
```

**Create `openapi-config.yaml`:**
```yaml
schemaFile: http://localhost:3000/api/docs-json
apiFile: ./src/store/api/baseApi.ts
apiImport: baseApi
outputFile: ./src/store/api/generatedApi.ts
exportName: generatedApi
hooks: true
```

---

## 📋 **Available API Endpoints**

### **Authentication**
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration

### **Jobs**
- `POST /api/v1/master/jobs` - Create job
- `GET /api/v1/master/jobs` - List jobs (with pagination)
- `GET /api/v1/master/jobs/:id` - Get job by ID
- `GET /api/v1/master/jobs/search` - Search jobs

### **House AWBs**
- `POST /api/v1/master/house-awbs` - Create house AWB
- `GET /api/v1/master/house-awbs` - List house AWBs
- `GET /api/v1/master/house-awbs/:id` - Get house AWB
- `GET /api/v1/master/house-awbs/search` - Search house AWBs

### **Master AWBs**
- `POST /api/v1/master/master-awbs` - Create master AWB
- `GET /api/v1/master/master-awbs` - List master AWBs
- `GET /api/v1/master/master-awbs/:id` - Get master AWB
- `GET /api/v1/master/master-awbs/search` - Search master AWBs

### **Master Data**
Similar CRUD endpoints for:
- `/api/v1/master/countries` - Countries
- `/api/v1/master/cities` - Cities
- `/api/v1/master/ports-airports` - Ports & Airports
- `/api/v1/master/carriers` - Carriers
- `/api/v1/master/commodities` - Commodities
- `/api/v1/master/parties` - Business Parties
- `/api/v1/master/items` - Shipment Items
- `/api/v1/master/cost-centers` - Cost Centers
- `/api/v1/master/financial-transactions` - Financial Transactions

### **Users**
- `GET /api/v1/users` - List users
- `GET /api/v1/users/:id` - Get user by ID

---

## 🔒 **Authentication**

All protected endpoints require JWT Bearer token:

```bash
Authorization: Bearer <your-jwt-token>
```

**Get Token:**
1. Login via `POST /api/v1/auth/login`
2. Extract `accessToken` from response
3. Use in `Authorization` header

**Swagger UI Auto-Auth:**
The Swagger UI automatically captures and stores JWT tokens from login requests!

---

## 📦 **OpenAPI Spec Structure**

```json
{
  "openapi": "3.0.0",
  "info": {
    "title": "Logistic Backend API",
    "version": "1.0.0"
  },
  "servers": [
    { "url": "http://localhost:3000" }
  ],
  "paths": {
    "/api/v1/auth/login": { ... },
    "/api/v1/master/jobs": { ... },
    ...
  },
  "components": {
    "schemas": {
      "CreateJobDto": { ... },
      "Job": { ... },
      ...
    },
    "securitySchemes": {
      "JWT-auth": { ... }
    }
  }
}
```

---

## 🛠️ **Development Workflow**

### **Update API Documentation**

When you add/modify endpoints:

1. **Update DTOs & Controllers** (with `@ApiTags`, `@ApiOperation`, etc.)
2. **Rebuild backend**: `npm run build`
3. **Export OpenAPI**: `npm run swagger:export`
4. **Regenerate frontend client** (see commands above)

### **Testing with Swagger UI**

1. Start backend: `npm run start:dev`
2. Open: http://localhost:3000/api/docs
3. Click "Authorize" button
4. Login via `/auth/login` endpoint
5. Token is auto-captured and applied to all requests!

---

## 📝 **Example: Generate TypeScript Types**

```bash
# Install type generator
npm install --save-dev openapi-typescript

# Generate types
npx openapi-typescript http://localhost:3000/api/docs-json \
  --output ./types/api.d.ts
```

Usage:
```typescript
import type { paths, components } from './types/api';

type CreateJobRequest = components['schemas']['CreateJobDto'];
type JobResponse = components['schemas']['Job'];
```

---

## 🚀 **Production Deployment**

### **Generate Static OpenAPI File**

```bash
# Before deployment
npm run swagger:export

# Commit openapi.json to repository
git add openapi.json openapi.yaml
git commit -m "Update OpenAPI spec"
```

### **Serve OpenAPI Spec**

The spec is automatically available at:
- **Development**: http://localhost:3000/api/docs-json
- **Production**: https://api.logistic-backend.com/api/docs-json

---

## 💡 **Tips & Best Practices**

1. **Always use DTOs** - They auto-generate schemas
2. **Add decorators** - `@ApiProperty()`, `@ApiResponse()`, etc.
3. **Tag endpoints** - Use `@ApiTags()` for organization
4. **Document examples** - Use `@ApiProperty({ example: '...' })`
5. **Keep updated** - Regenerate spec after API changes

---

## 🆘 **Troubleshooting**

### **Swagger UI not showing endpoints?**
- Ensure backend is running: `npm run start:dev`
- Check for TypeScript errors: `npm run build`
- Verify decorators on controllers/DTOs

### **Frontend client generation fails?**
- Ensure OpenAPI file is valid JSON
- Try validating at: https://editor.swagger.io/
- Check node version compatibility

### **Missing schemas in spec?**
- Add `@ApiProperty()` to DTO properties
- Import and use DTOs in `@ApiBody()`, `@ApiResponse()`

---

## 📚 **Resources**

- **NestJS OpenAPI**: https://docs.nestjs.com/openapi/introduction
- **Swagger Editor**: https://editor.swagger.io/
- **OpenAPI Spec**: https://swagger.io/specification/
- **TypeScript Codegen**: https://github.com/ferdikoomen/openapi-typescript-codegen

---

**Last Updated**: Check package.json version
**API Version**: 1.0.0

