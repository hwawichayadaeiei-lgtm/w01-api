// นำเข้า Controller, Get และ Query จาก NestJS
import { Controller, Get, Query } from '@nestjs/common';

// นำเข้า ShippingService เพื่อใช้คำนวณค่าจัดส่ง
import { ShippingService } from './shipping.service.js';

// กำหนดเส้นทางหลักของ API เป็น /shipping
@Controller('shipping')
export class ShippingController {

  // รับ ShippingService เข้ามาใช้งานผ่าน Dependency Injection
  constructor(
    private readonly shippingService: ShippingService,
  ) {}

  // กำหนดให้ API นี้รองรับ HTTP GET
  @Get()
  calculate(
    // รับค่าน้ำหนักจาก Query Parameter
    @Query('weight') weight?: string,

    // รับพื้นที่จัดส่งจาก Query Parameter
    @Query('zone') zone?: string,
  ) {
    // ส่งค่าน้ำหนักและพื้นที่ไปให้ Service คำนวณ
    // แล้วส่งผลลัพธ์กลับไปยังผู้เรียก API
    return this.shippingService.calculate(weight, zone);
  }
}
