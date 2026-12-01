
import { Controller, Get, Query } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

// กำหนดเส้นทาง API เป็น /electricity
@Controller('electricity')
export class ElectricityController {

  // เรียกใช้งาน ElectricityService
  constructor(
    private readonly electricityService: ElectricityService,
  ) {}

  // รับคำขอ GET /electricity
  @Get()
  calculate(
    // รับจำนวนหน่วยไฟฟ้าจาก Query Parameter
    @Query('units') units?: string,

    // รับประเภทผู้ใช้ไฟฟ้าจาก Query Parameter
    @Query('type') type?: string,
  ) {
    // ส่งข้อมูลไปให้ Service คำนวณค่าไฟฟ้า
    return this.electricityService.calculate(units, type);
  }
}
