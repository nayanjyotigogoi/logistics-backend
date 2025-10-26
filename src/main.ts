import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { TransformResponseInterceptor } from './common/interceptors/transform-response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global exception filters
  app.useGlobalFilters(new AllExceptionsFilter(), new HttpExceptionFilter());

  // Global response interceptor for consistent API structure
  app.useGlobalInterceptors(new TransformResponseInterceptor());

  // CORS configuration (support multiple origins via comma-separated env)
  const rawOrigins = configService.get<string>('app.corsOrigin');
  const allowedOrigins = rawOrigins
    ?.split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins?.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked: ${origin}`), false);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  // Security headers
  app.use(helmet());

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Logistic Backend API')
    .setDescription(
      'A comprehensive logistic management system API built with NestJS',
    )
    .setVersion('1.0.0')
    .setContact(
      'Logistic Team',
      'https://logistic-backend.com',
      'support@logistic-backend.com',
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
    .addTag(
      'Master Data',
      'Master data endpoints (countries, cities, ports/airports, carriers, commodities, parties)',
    )
    .addTag('Countries')
    .addTag('Cities')
    .addTag('Ports/Airports')
    .addTag('Carriers')
    .addTag('Commodities')
    .addTag('Parties')
    .addServer('http://localhost:3000', 'Development server')
    .addServer('https://api.logistic-backend.com', 'Production server')
    .build();

  const openApiDoc = SwaggerModule.createDocument(app, config);
  // Expose JSON for frontend generators
  const httpAdapter = app.getHttpAdapter();
  httpAdapter.get('/api/docs-json', (req, res) => {
    res.json(openApiDoc);
  });
  SwaggerModule.setup('api/docs', app, openApiDoc, {
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      docExpansion: 'none',
      filter: true,
      showRequestHeaders: true,
      tryItOutEnabled: true,
      requestInterceptor: (req) => {
        // Auto-add JWT token to requests if available
        const token = localStorage.getItem('swagger-jwt-token');
        if (
          token &&
          req.url.includes('/api/v1/') &&
          !req.url.includes('/auth/login') &&
          !req.url.includes('/auth/register')
        ) {
          req.headers['Authorization'] = `Bearer ${token}`;
        }
        return req;
      },
      responseInterceptor: (res) => {
        // Auto-capture JWT token from login responses
        if (res.url && res.url.includes('/auth/login') && res.status === 200) {
          try {
            const responseData = JSON.parse(res.text);
            if (
              responseData.success &&
              responseData.data &&
              responseData.data.accessToken
            ) {
              localStorage.setItem(
                'swagger-jwt-token',
                responseData.data.accessToken,
              );
              console.log('🔑 JWT token automatically captured and saved!');
              // Update the authorization input if it exists
              setTimeout(() => {
                const authInput = document.querySelector(
                  'input[placeholder*="JWT"]',
                ) as HTMLInputElement | null;
                if (authInput) {
                  authInput.value = responseData.data.accessToken;
                  // Trigger change event to update Swagger UI
                  authInput.dispatchEvent(
                    new Event('input', { bubbles: true }),
                  );
                }
              }, 100);
            }
          } catch (e) {
            console.log('Could not parse login response:', e);
          }
        }
        return res;
      },
    },
    customSiteTitle: 'Logistic Backend API Documentation',
    customfavIcon: 'https://nestjs.com/img/logo-small.svg',
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info .title { color: #1f2937; }
      .swagger-ui .auth-wrapper { margin: 20px 0; }
      .swagger-ui .auth-btn-wrapper { margin: 10px 0; }
      .swagger-ui .info .description { margin-bottom: 20px; }
      .swagger-ui .info .description::after {
        content: "🔐 Auto-Authentication: Login once and all protected endpoints will work automatically!";
        display: block;
        background: #e3f2fd;
        padding: 10px;
        border-radius: 5px;
        margin-top: 10px;
        font-weight: bold;
        color: #1976d2;
      }
    `,
    customJs: `
      // Enhanced JWT token management for Swagger UI
      window.addEventListener('load', function() {
        console.log('🚀 Swagger UI loaded with auto-authentication enabled');
        
        // Override fetch to capture JWT tokens
        const originalFetch = window.fetch;
        window.fetch = function(...args) {
          return originalFetch.apply(this, args).then(response => {
            // Clone response to read it without consuming the original
            const clonedResponse = response.clone();
            
            if (args[0] && args[0].includes('/auth/login') && response.ok) {
              clonedResponse.json().then(data => {
                if (data.success && data.data && data.data.accessToken) {
                  const token = data.data.accessToken;
                  localStorage.setItem('swagger-jwt-token', token);
                  console.log('🔑 JWT token captured:', token.substring(0, 50) + '...');
                  
                  // Auto-fill the authorization input
                  setTimeout(() => {
                    const authInput = document.querySelector('input[placeholder*="JWT"]');
                    if (authInput) {
                      authInput.value = token;
                      authInput.dispatchEvent(new Event('input', { bubbles: true }));
                      console.log('✅ JWT token set in authorization input');
                    }
                  }, 500);
                  
                  // Show success message
                  showNotification('🔑 JWT token captured! All protected endpoints are now ready to use.', 'success');
                }
              }).catch(e => console.log('Error parsing login response:', e));
            }
            return response;
          });
        };
        
        // Function to show notifications
        function showNotification(message, type = 'info') {
          const notification = document.createElement('div');
          notification.style.cssText = \`
            position: fixed;
            top: 20px;
            right: 20px;
            background: \${type === 'success' ? '#4caf50' : '#2196f3'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 10000;
            font-family: Arial, sans-serif;
            font-size: 14px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            max-width: 400px;
          \`;
          notification.textContent = message;
          document.body.appendChild(notification);
          
          setTimeout(() => {
            notification.remove();
          }, 5000);
        }
        
        // Auto-set token on page load if available
        const savedToken = localStorage.getItem('swagger-jwt-token');
        if (savedToken) {
          setTimeout(() => {
            const authInput = document.querySelector('input[placeholder*="JWT"]');
            if (authInput) {
              authInput.value = savedToken;
              authInput.dispatchEvent(new Event('input', { bubbles: true }));
              console.log('🔑 Restored saved JWT token');
            }
          }, 1000);
        }
      });
    `,
  });

  const port = configService.get<number>('app.port');
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}/api/v1`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api/docs`);
  console.log(`🧩 Swagger JSON: http://localhost:${port}/api/docs-json`);
  console.log(`🌍 Environment: ${configService.get<string>('app.nodeEnv')}`);
}

bootstrap();
