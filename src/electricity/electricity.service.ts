
import { Injectable, BadRequestException } from '@nestjs/common';

// กำหนดให้คลาสนี้เรียกใช้งานผ่าน Dependency Injection ได้
@Injectable()
export class ElectricityService {

  // ฟังก์ชันคำนวณค่าไฟฟ้า รับจำนวนหน่วยและประเภทผู้ใช้
  calculate(units?: string, type?: string) {

    // ตรวจสอบว่ามีการส่งจำนวนหน่วยมาหรือไม่ และต้องไม่เป็นค่าว่าง
    if (units === undefined || units.trim() === '') {
      throw new BadRequestException(
        'units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
      );
    }

    // แปลงจำนวนหน่วยจาก String เป็น Number
    const numUnits = Number(units);

    // ตรวจสอบว่าจำนวนหน่วยเป็นจำนวนเต็มและไม่น้อยกว่า 0
    if (!Number.isInteger(numUnits) || numUnits < 0) {
      throw new BadRequestException(
        'units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
      );
    }

    // กำหนดค่าบริการรายเดือนตามประเภทผู้ใช้
    const serviceCharges: Record<string, number> = {
      residential: 40, // บ้านพักอาศัย ค่าบริการ 40 บาท
      business: 90,    // ธุรกิจ ค่าบริการ 90 บาท
    };

    // ตรวจสอบประเภทผู้ใช้ไฟฟ้า
    if (type === undefined || !(type in serviceCharges)) {
      throw new BadRequestException(
        'type ต้องเป็น residential หรือ business',
      );
    }

    // คำนวณค่าพลังงานไฟฟ้าแบบอัตราขั้นบันได
    let energyCharge: number;

    if (numUnits <= 150) {
      // ถ้าใช้ไฟไม่เกิน 150 หน่วย คิดหน่วยละ 3 บาท
      energyCharge = numUnits * 3;
    } else {
      // 150 หน่วยแรก คิดหน่วยละ 3 บาท
      const firstTier = 150 * 3;

      // ส่วนที่เกิน 150 หน่วย คิดหน่วยละ 4 บาท
      const extraUnits = (numUnits - 150) * 4;

      // รวมค่าพลังงานทั้งสองส่วน
      energyCharge = firstTier + extraUnits;
    }

    // ดึงค่าบริการตามประเภทผู้ใช้ไฟฟ้า
    const serviceCharge = serviceCharges[type];

    // รวมค่าพลังงานและค่าบริการรายเดือน
    const total = energyCharge + serviceCharge;

    // ส่งผลลัพธ์กลับไปให้ Controller
    return {
      units: numUnits,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}
