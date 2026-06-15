import { NextRequest, NextResponse } from "next/server";
import { getStudents } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const students = await getStudents();
    return NextResponse.json({ success: true, students });
  } catch (error: any) {
    console.error("Error listing students in API:", error);
    return NextResponse.json({ error: "ไม่สามารถเรียกประวัติผู้เรียนได้จ้ะ" }, { status: 500 });
  }
}
