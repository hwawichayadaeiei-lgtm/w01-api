import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConverterModule } from './converter/converter.module.js';
import { Converter2Module } from './converter2/converter2.module.js';
import { Converter3Module } from './converter3/converter3.module.js';
import { ShippingModule } from './shipping/shipping.module.js';
import { FineModule } from './fine/fine.module.js';
import { ElectricityModule } from './electricity/electricity.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'w01-api',
    }),
    ConverterModule,
    Converter2Module,
    Converter3Module,
    ShippingModule,
    FineModule,
    ElectricityModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
