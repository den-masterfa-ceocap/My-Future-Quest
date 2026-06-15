import { NextRequest, NextResponse } from "next/server";
import { saveStudent } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    if (!body.name || !body.school) {
      return NextResponse.json({ error: "ชื่อและชื่อโรงเรียนเป็นสิ่งสำคัญนะลูก" }, { status: 400 });
    }

    const savedRecord = await saveStudent({
      name: body.name,
      school: body.school,
      grade: body.grade || "ม.3",
      avatar: body.avatar || { body: "wizard", color: "amber", item: "glasses" },
      answers: body.answers || {},
      metrics: body.metrics || { mbti: { ei: 50, sn: 50, tf: 50, jp: 50 }, riasec: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 } },
      aiReport: body.aiReport
    });

    return NextResponse.json({ success: true, student: savedRecord });
  } catch (error: any) {
    console.error("Error in save student route:", error);
    return NextResponse.json({ error: "เกิดปัญหาภายในระบบ ไม่พบข้อมูลบันทึก" }, { status: 500 });
  }
}
