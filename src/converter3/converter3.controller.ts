import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { Converter3Service } from './converter3.service.js';
import { CreateConverter3Dto } from './dto/create-converter3.dto.js';
import { UpdateConverter3Dto } from './dto/update-converter3.dto.js';

@Controller('converter3')
export class Converter3Controller {
  constructor(private readonly converter3Service: Converter3Service) {}

  @Post()
  create(@Body() createConverter3Dto: CreateConverter3Dto) {
    return this.converter3Service.create(createConverter3Dto);
  }

  @Get()
  findAll() {
    return this.converter3Service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.converter3Service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateConverter3Dto: UpdateConverter3Dto) {
    return this.converter3Service.update(+id, updateConverter3Dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.converter3Service.remove(+id);
  }
}
