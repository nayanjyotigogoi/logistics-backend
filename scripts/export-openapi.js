const { NestFactory } = require('@nestjs/core');
const { SwaggerModule, DocumentBuilder } = require('@nestjs/swagger');
const { AppModule } = require('../dist/app.module');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

async function exportOpenAPI() {
  try {
    console.log('🚀 Starting OpenAPI export...\n');

    // Create the NestJS application
    const app = await NestFactory.create(AppModule, { logger: false });
    
    // Configure Swagger (same as main.ts)
    const config = new DocumentBuilder()
      .setTitle('Logistic Backend API')
      .setDescription('A comprehensive logistic management system API built with NestJS')
      .setVersion('1.0.0')
      .setContact(
        'Logistic Team',
        'https://logistic-backend.com',
        'support@logistic-backend.com'
      )
      .setLicense('MIT', 'https://opensource.org/licenses/MIT')
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          name: 'JWT',
          description: 'Enter JWT token',
          in: 'header',
        },
        'JWT-auth',
      )
      .addTag('Authentication', 'User authentication and authorization endpoints')
      .addTag('Users', 'User management endpoints')
      .addTag('Health', 'Health check endpoints')
      .addTag('Jobs', 'Job management endpoints')
      .addTag('House AWBs', 'House air waybills management')
      .addTag('Master AWBs', 'Master air waybills management')
      .addTag('Countries', 'Country master data')
      .addTag('Cities', 'City master data')
      .addTag('Ports/Airports', 'Ports and airports data')
      .addTag('Carriers', 'Carrier information')
      .addTag('Commodities', 'Commodity types')
      .addTag('Parties', 'Business parties (shippers, consignees, etc.)')
      .addTag('Items', 'Shipment items')
      .addTag('Cost Centers', 'Cost center management')
      .addTag('Financial Transactions', 'Financial transaction tracking')
      .addServer('http://localhost:3000', 'Development server')
      .addServer('https://api.logistic-backend.com', 'Production server')
      .build();

    // Generate the OpenAPI document
    const document = SwaggerModule.createDocument(app, config);
    
    // Ensure output directories exist
    const outputDir = path.join(__dirname, '..');
    const frontendApiDir = path.join(__dirname, '../../logistics-frontend/api-docs');
    
    if (!fs.existsSync(frontendApiDir)) {
      fs.mkdirSync(frontendApiDir, { recursive: true });
    }
    
    // 1. Write JSON to backend root
    const jsonPath = path.join(outputDir, 'openapi.json');
    fs.writeFileSync(jsonPath, JSON.stringify(document, null, 2));
    console.log('✅ JSON generated: openapi.json');
    
    // 2. Write YAML to backend root
    const yamlString = yaml.dump(document, {
      indent: 2,
      lineWidth: 120,
      noRefs: true,
      sortKeys: false,
    });
    const yamlPath = path.join(outputDir, 'openapi.yaml');
    fs.writeFileSync(yamlPath, yamlString);
    console.log('✅ YAML generated: openapi.yaml');
    
    // 3. Copy JSON to frontend
    const frontendJsonPath = path.join(frontendApiDir, 'openapi.json');
    fs.writeFileSync(frontendJsonPath, JSON.stringify(document, null, 2));
    console.log('✅ Copied to frontend: ../logistics-frontend/api-docs/openapi.json');
    
    // 4. Generate summary
    console.log('\n📊 API Summary:');
    console.log(`   Total endpoints: ${Object.keys(document.paths).length}`);
    console.log(`   Tags: ${document.tags?.length || 0}`);
    console.log(`   Schemas: ${Object.keys(document.components?.schemas || {}).length}`);
    
    console.log('\n🎯 Next Steps:');
    console.log('   1. Start backend: npm run start:dev');
    console.log('   2. View Swagger UI: http://localhost:3000/api/docs');
    console.log('   3. Download JSON: http://localhost:3000/api/docs-json');
    console.log('\n   To generate frontend client:');
    console.log('   cd ../logistics-frontend');
    console.log('   npx openapi-typescript-codegen --input api-docs/openapi.json --output src/api --client axios');
    
    // Close the application
    await app.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error generating OpenAPI:', error);
    process.exit(1);
  }
}

exportOpenAPI();

