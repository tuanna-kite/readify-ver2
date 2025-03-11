import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './identity/users/users.module';
import { AuthModule } from './identity/auth/auth.module';
import { ProductsModule } from './catalogs/products/products.module';
import { CategoriesModule } from './catalogs/categories/categories.module';
import { TagsModule } from './catalogs/tags/tags.module';
import { AuthorsModule } from './catalogs/authors/authors.module';
import { OrdersModule } from './checkouts/orders/orders.module';
import { PaymentsModule } from './checkouts/payments/payments.module';
import { AdminsModule } from './identity/admins/admins.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VendorsModule } from './identity/vendors/vendors.module';
import AppConfig from './configs/app.config';
import DatabaseConfig from './configs/database.config';
import environmentValidation from './configs/environment.validation';
import { EConfigKeys } from './configs/config-keys';
import { EmailModule } from './common/modules/email/email.module';
import { AppLoggerService } from './common/modules/logger/app-logger.service';
import { GroupsModule } from './identity/groups/groups.module';
import { PermissionsModule } from './identity/permissions/permissions.module';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { ApiDataResponseInterceptor } from './common/interceptors/api-data-response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { BundlesModule } from './catalogs/bundles/bundles.module';
import { SeriesModule } from './catalogs/series/series.module';
import { OrderItemsModule } from './checkouts/order-items/order-items.module';
import { CartsModule } from './checkouts/carts/carts.module';
import { PromotionsModule } from './checkouts/promotions/promotions.module';
import { SalesEventsModule } from './checkouts/sales-events/sales-events.module';
import { MediaModule } from './common/modules/media/media.module';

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
    AdminsModule,
    VendorsModule,
    EmailModule,
    GroupsModule,
    PermissionsModule,
    BundlesModule,
    SeriesModule,
    OrderItemsModule,
    CartsModule,
    PromotionsModule,
    SalesEventsModule,
    MediaModule,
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
 * TODO: Setup Authorization Guard
 */
