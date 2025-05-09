import { ClassSerializerInterceptor, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppService } from './app.service';
import { UsersModule } from './identity/users/users.module';
import { AuthModule } from './identity/auth/auth.module';
import { PaymentsModule } from './checkouts/payments/payments.module';
import { AdminsModule } from './identity/admins/admins.module';
import { VendorsModule } from './identity/vendors/vendors.module';
import { EConfigKeys } from './configs/config-keys';
import { EmailModule } from './common/modules/email/email.module';
import { PinoLoggerService } from './common/modules/logger/pino-logger.service';
import { GroupsModule } from './identity/groups/groups.module';
import { PermissionsModule } from './identity/permissions/permissions.module';
import { CartsModule } from './interactions/carts/carts.module';
import { MediaModule } from './common/modules/media/media.module';
import { VerificationsModule } from './identity/verifications/verifications.module';
import { OrdersModule } from './checkouts/orders/orders.module';
import AppConfig from './configs/app.config';
import DatabaseConfig from './configs/database.config';
import RedisConfig from './configs/redis.config';
import HttpConfig from './configs/http.config';
import environmentValidation from './configs/environment.validation';
import { LoggerModule } from './common/modules/logger/pino-logger.module';
import { PromotionsModule } from './promotions/promotions.module';
import { CatalogsModule } from './catalogs/catalogs.module';
import { CheckoutsModule } from './checkouts/checkouts.module';
import { EntityExistValidator } from './common/validators/entity-exist.validator';
import { InteractionModule } from './interactions/interaction.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import UploadConfig from './configs/upload.config';
import MomoConfig from './configs/momo.config';
import firebaseConfig from './configs/firebase.config';

const ENV = process.env.NODE_ENV;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ENV ? `.env.${ENV}` : '.env',
      load: [
        AppConfig,
        DatabaseConfig,
        RedisConfig,
        HttpConfig,
        UploadConfig,
        MomoConfig,
        firebaseConfig,
      ],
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
    CatalogsModule,
    InteractionModule,
    OrdersModule,
    PaymentsModule,
    AdminsModule,
    VendorsModule,
    EmailModule,
    GroupsModule,
    PermissionsModule,
    CartsModule,
    MediaModule,
    LoggerModule,
    PromotionsModule,
    CheckoutsModule,
  ],
  providers: [
    AppService,
    PinoLoggerService,
    EntityExistValidator,
    {
      useClass: ClassSerializerInterceptor,
      provide: APP_INTERCEPTOR,
    },
  ],
  exports: [PinoLoggerService],
})
export class AppModule {}
