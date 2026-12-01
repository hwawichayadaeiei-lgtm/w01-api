import { Module } from '@nestjs/common';
import { Converter3Service } from './converter3.service.js';
import { Converter3Controller } from './converter3.controller.js';

@Module({
  controllers: [Converter3Controller],
  providers: [Converter3Service],
})
export class Converter3Module {}
