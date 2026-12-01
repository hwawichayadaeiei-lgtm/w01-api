import { Test, TestingModule } from '@nestjs/testing';
import { Converter3Service } from './converter3.service.js';

describe('Converter3Service', () => {
  let service: Converter3Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Converter3Service],
    }).compile();

    service = module.get<Converter3Service>(Converter3Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
