
import { Injectable, BadRequestException } from '@nestjs/common';

// กำหนดให้คลาสนี้สามารถเรียกใช้งานผ่าน Dependency Injection ได้
@Injectable()
export class FineService {

  // ฟังก์ชันคำนวณค่าปรับ รับจำนวนวันและประเภทหนังสือ
  calculate(days?: string, type?: string) {

    // ตรวจสอบว่ามีการส่งจำนวนวันมาหรือไม่ และต้องไม่เป็นค่าว่าง
    if (days === undefined || days.trim() === '') {
      throw new BadRequestException(
        'days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
      );
    }

    // แปลงจำนวนวันจาก String เป็น Number
    const numDays = Number(days);

    // ตรวจสอบว่าจำนวนวันเป็นจำนวนเต็มและต้องไม่น้อยกว่า 0
    if (!Number.isInteger(numDays) || numDays < 0) {
      throw new BadRequestException(
        'days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
      );
    }

    // กำหนดอัตราค่าปรับตามประเภทหนังสือ
    const rates: Record<string, number> = {
      general: 5,   // หนังสือทั่วไป วันละ 5 บาท
      reserve: 20,  // หนังสือสำรอง วันละ 20 บาท
      reference: 50, // หนังสืออ้างอิง วันละ 50 บาท
    };

    // ตรวจสอบว่าประเภทหนังสือถูกต้องหรือไม่
    if (type === undefined || !(type in rates)) {
      throw new BadRequestException(
        'type ต้องเป็น general, reserve หรือ reference',
      );
    }

    // หักวันผ่อนผัน 3 วันแรก
    // หากจำนวนวันไม่เกิน 3 วัน จะไม่มีวันที่ต้องคิดค่าปรับ
    const chargeableDays = Math.max(0, numDays - 3);

    // ดึงอัตราค่าปรับตามประเภทหนังสือ
    const rate = rates[type];

    // คำนวณค่าปรับก่อนจำกัดเพดาน
    const calculatedTotal = chargeableDays * rate;

    // จำกัดค่าปรับสูงสุดไม่เกิน 500 บาท
    const total = Math.min(calculatedTotal, 500);

    // ส่งผลลัพธ์กลับไปให้ Controller
    return {
      days: numDays,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}
