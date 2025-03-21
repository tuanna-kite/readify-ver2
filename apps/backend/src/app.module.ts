import { Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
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
import { VendorsModule } from './identity/vendors/vendors.module';
import { EConfigKeys } from './configs/config-keys';
import { EmailModule } from './common/modules/email/email.module';
import { PinoLoggerService } from './common/modules/logger/pino-logger.service';
import { GroupsModule } from './identity/groups/groups.module';
import { PermissionsModule } from './identity/permissions/permissions.module';
import { ApiDataResponseInterceptor } from './common/interceptors/api-data-response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { BundlesModule } from './catalogs/bundles/bundles.module';
import { SeriesModule } from './catalogs/series/series.module';
import { OrderItemsModule } from './checkouts/order-items/order-items.module';
import { CartsModule } from './checkouts/carts/carts.module';
import { PromotionsModule } from './checkouts/promotions/promotions.module';
import { SalesEventsModule } from './checkouts/sales-events/sales-events.module';
import { MediaModule } from './common/modules/media/media.module';
import { VerificationsModule } from './identity/verifications/verifications.module';
import { FlashSalesModule } from './promotions/flash-sales/flash-sales.module';
import { DiscountsModule } from './promotions/discounts/discounts.module';
import { CouponsModule } from './promotions/coupons/coupons.module';
import { VouchersModule } from './promotions/vouchers/vouchers.module';
import AppConfig from './configs/app.config';
import DatabaseConfig from './configs/database.config';
import environmentValidation from './configs/environment.validation';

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
    AuthModule,
    VerificationsModule,
    UsersModule,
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
    FlashSalesModule,
    DiscountsModule,
    CouponsModule,
    VouchersModule,
  ],
  providers: [AppService, PinoLoggerService],
  exports: [PinoLoggerService],
})
export class AppModule {}
