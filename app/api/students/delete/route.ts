import { NextRequest, NextResponse } from "next/server";
import { deleteStudent } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { id, passcode } = await req.json();

    if (passcode !== "kruden123") {
      return NextResponse.json({ error: "รหัสผ่านครูแนะแนวไม่ถูกต้องจ้ะ ลองป้อนใหม่อีกทีนะ" }, { status: 403 });
    }

    if (!id) {
      return NextResponse.json({ error: "ไม่ระบุรหัสนักเรียนจ้ะ" }, { status: 400 });
    }

    const success = await deleteStudent(id);
    if (success) {
      return NextResponse.json({ success: true, message: "ลบประวัติการร่วมประเมินดวงดาวเรียบร้อยจ้ะ" });
    } else {
      return NextResponse.json({ error: "ไม่พบรหัสผู้เรียนคนนี้ในสารบบดวงดาว" }, { status: 404 });
    }
  } catch (error: any) {
    console.error("Error deleting student in API:", error);
    return NextResponse.json({ error: "ขัดข้องในฝั่งเซิร์ฟเวอร์ฐานข้อมูล" }, { status: 500 });
  }
}
