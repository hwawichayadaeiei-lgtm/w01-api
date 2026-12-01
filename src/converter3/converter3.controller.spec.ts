import { Test, TestingModule } from '@nestjs/testing';
import { Converter3Controller } from './converter3.controller.js';
import { Converter3Service } from './converter3.service.js';

describe('Converter3Controller', () => {
  let controller: Converter3Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Converter3Controller],
      providers: [Converter3Service],
    }).compile();

    controller = module.get<Converter3Controller>(Converter3Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
