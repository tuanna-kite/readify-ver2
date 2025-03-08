import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
import { TagsModule } from './tags/tags.module';
import { AuthorsModule } from './authors/authors.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';
import { ContactsModule } from './contact/contacts.module';
import { AdminsModule } from './admins/admins.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VendorsModule } from './vendors/vendors.module';
import AppConfig from './configs/app.config';
import DatabaseConfig from './configs/database.config';
import environmentValidation from './configs/environment.validation';
import { EConfigKeys } from './configs/config-keys';
import { EmailModule } from './email/email.module';
import { AppLoggerService } from './logger/app-logger.service';
import { Group } from './groups/group.entity';
import { Permission } from './permissions/permission.entity';
import { GroupsModule } from './groups/groups.module';
import { PermissionsModule } from './permissions/permissions.module';
import User from './users/user.entity';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { ApiDataResponseInterceptor } from './common/interceptors/api-data-response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

const ENV = process.env.NODE_ENV;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ENV ? `.env.${ENV}` : '.env',
      load: [AppConfig, DatabaseConfig],
      validationSchema: environmentValidation,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get(`${EConfigKeys.Database}.host`),
        port: +configService.get(`${EConfigKeys.Database}.port`),
        username: configService.get(`${EConfigKeys.Database}.username`),
        password: configService.get(`${EConfigKeys.Database}.password`),
        database: configService.get(`${EConfigKeys.Database}.database`),
        synchronize: configService.get(`${EConfigKeys.Database}.synchronize`),
        autoLoadEntities: configService.get(
          `${EConfigKeys.Database}.autoLoadEntities`,
        ),
      }),
    }),
    UsersModule,
    AuthModule,
    ProductsModule,
    CategoriesModule,
    TagsModule,
    AuthorsModule,
    OrdersModule,
    PaymentsModule,
    ContactsModule,
    AdminsModule,
    VendorsModule,
    EmailModule,
    GroupsModule,
    PermissionsModule,
  ],
  providers: [
    AppService,
    AppLoggerService,
    {
      provide: APP_INTERCEPTOR,
      useClass: ApiDataResponseInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
  exports: [AppLoggerService],
  controllers: [AppController],
})
export class AppModule {}

/**
 * TODO: Setup JwtModule
 */
