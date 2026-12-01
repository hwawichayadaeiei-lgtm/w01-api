import { Injectable } from '@nestjs/common';
import { CreateConverter3Dto } from './dto/create-converter3.dto.js';
import { UpdateConverter3Dto } from './dto/update-converter3.dto.js';

@Injectable()
export class Converter3Service {
  create(createConverter3Dto: CreateConverter3Dto) {
    return 'This action adds a new converter3';
  }

  findAll() {
    return `This action returns all converter3`;
  }

  findOne(id: number) {
    return `This action returns a #${id} converter3`;
  }

  update(id: number, updateConverter3Dto: UpdateConverter3Dto) {
    return `This action updates a #${id} converter3`;
  }

  remove(id: number) {
    return `This action removes a #${id} converter3`;
  }
}
