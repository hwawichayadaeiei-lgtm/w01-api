
import { Controller, Get, Query } from '@nestjs/common';
import { FineService } from './fine.service.js';

// กำหนดเส้นทางหลักของ API เป็น /fine
@Controller('fine')
export class FineController {
  // เรียกใช้งาน FineService ผ่าน Dependency Injection
  constructor(
    private readonly fineService: FineService,
  ) {}

  // รับคำขอ GET /fine
  @Get()
  calculate(
    // รับจำนวนวันที่เกินกำหนดจาก Query Parameter
    @Query('days') days?: string,

    // รับประเภทหนังสือจาก Query Parameter
    @Query('type') type?: string,
  ) {
    // ส่งข้อมูลไปให้ Service คำนวณค่าปรับ
    return this.fineService.calculate(days, type);
  }
}
