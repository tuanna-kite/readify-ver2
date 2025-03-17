import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication, port: number = 3001): void {
  const config = new DocumentBuilder()
    .setTitle('📚 Readify API') // ✅ Project name
    .setDescription('API documentation for Readify, an online book marketplace') // ✅ API description
    .setVersion('1.0') // ✅ API version
    .addBearerAuth() // ✅ Enables JWT Authentication in Swagger UI
    // .setContact('Readify Team', 'https://readify.com', 'support@readify.com') // ✅ Contact info
    .setLicense('MIT', 'https://opensource.org/licenses/MIT') // ✅ License info
    .addTag('Auth', 'Endpoints related to user authentication') // ✅ Grouping by tags
    .addTag('Users', 'Endpoints for user management')
    .addTag('Products', 'Endpoints for books, bundles, and categories')
    .addServer('http://localhost:3001', 'Local Development') // ✅ Server definition
    // .addServer('https://api.readify.com', 'Production API') // ✅ Production API URL
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // ✅ Keeps JWT token between page reloads
    },
    customSiteTitle: 'Readify API Documentation',
  });

  console.log('📄 Swagger Docs available at http://localhost:3001/api/docs');
}
