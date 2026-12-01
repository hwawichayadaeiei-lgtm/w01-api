
import { Injectable, BadRequestException } from '@nestjs/common';

// กำหนดให้คลาสนี้สามารถถูกเรียกใช้งานผ่าน Dependency Injection ได้
@Injectable()
export class ShippingService {

  // ฟังก์ชันคำนวณค่าจัดส่ง รับค่าน้ำหนักและพื้นที่จัดส่ง
  calculate(weight?: string, zone?: string) {

    // ตรวจสอบว่ามีการส่งค่าน้ำหนักมาหรือไม่ และต้องไม่เป็นค่าว่าง
    if (weight === undefined || weight.trim() === '') {
      throw new BadRequestException(
        'weight ต้องเป็นตัวเลขมากกว่า 0',
      );
    }

    // แปลงค่าน้ำหนักจาก String ให้เป็น Number
    const numWeight = Number(weight);

    // ตรวจสอบว่าน้ำหนักเป็นตัวเลขที่ถูกต้อง และต้องมากกว่า 0
    if (!Number.isFinite(numWeight) || numWeight <= 0) {
      throw new BadRequestException(
        'weight ต้องเป็นตัวเลขมากกว่า 0',
      );
    }

    // กำหนดค่าบริการเพิ่มเติมตามพื้นที่จัดส่ง
    const zoneFees = {
      bangkok: 0,  // กรุงเทพฯ ไม่มีค่าบริการเพิ่มเติม
      north: 10,   // ภาคเหนือ เพิ่ม 10 บาท
      south: 25,   // ภาคใต้ เพิ่ม 25 บาท
    };

    // ตรวจสอบว่าพื้นที่จัดส่งเป็นค่าที่กำหนดไว้หรือไม่
    if (
      zone !== 'bangkok' &&
      zone !== 'north' &&
      zone !== 'south'
    ) {
      // หากพื้นที่ไม่ถูกต้อง ให้ส่งข้อผิดพลาด HTTP 400
      throw new BadRequestException(
        'zone ต้องเป็น bangkok, north หรือ south',
      );
    }

    // คำนวณน้ำหนักส่วนที่เกินจาก 1 กิโลกรัม
    // ใช้ Math.ceil ปัดเศษขึ้นเป็นจำนวนกิโลกรัมเต็ม
    // ใช้ Math.max เพื่อไม่ให้ค่าน้ำหนักส่วนเกินติดลบ
    const extraKg = Math.max(0, Math.ceil(numWeight - 1));

    // ค่าจัดส่งพื้นฐาน 50 บาท สำหรับกิโลกรัมแรก
    // และเพิ่ม 18 บาทต่อน้ำหนักส่วนเกินทุก 1 กิโลกรัม
    const baseFee = 50 + (extraKg * 18);

    // ดึงค่าบริการเพิ่มเติมตามพื้นที่ที่เลือก
    const zoneFee = zoneFees[zone];

    // รวมค่าจัดส่งพื้นฐานกับค่าบริการเพิ่มเติม
    // Math.round ใช้ปัดเศษผลลัพธ์ให้เป็นจำนวนเต็ม
    const total = Math.round(baseFee + zoneFee);

    // ส่งผลลัพธ์กลับไปให้ Controller
    return {
      weight: numWeight, // น้ำหนักที่แปลงเป็นตัวเลขแล้ว
      zone: zone,        // พื้นที่จัดส่ง
      baseFee,           // ค่าจัดส่งพื้นฐาน
      zoneFee,           // ค่าบริการเพิ่มเติมตามพื้นที่
      total,             // ค่าจัดส่งรวมทั้งหมด
    };
  }
}
