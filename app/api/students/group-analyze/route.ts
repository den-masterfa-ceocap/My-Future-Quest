import { GoogleGenerativeAI, SchemaType, ResponseSchema } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { getStudents } from "@/lib/db";

export const dynamic = "force-dynamic";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const { passcode } = await req.json();

    if (passcode !== "kruden123") {
      return NextResponse.json({ error: "รหัสผ่านเพื่อเรียกฐานการวิเคราะห์กิจกรรมไม่ถูกต้องจ้ะ" }, { status: 403 });
    }

    const students = await getStudents();
    
    if (students.length === 0) {
      return NextResponse.json({
        success: true,
        analysis: {
          cohortInsight: "เพิ่งตั้งโต๊ะแนะแนว ยังไม่มีลูกดวงดาวเข้ามาปักหลักเลยจ้ะ",
          dominantArchetype: "รอกิจกรรมเริ่มจารึกดวงดาว",
          coachingActivities: [],
          kruDenLetter: "เมื่อลูกๆ ในห้องร่วมทางทำแบบทดสอบ แดชบอร์ดนี้จะสะท้อนพลังกลุ่มให้ครูเด่นวิเคราะห์กิจกรรมทันทีเลยนะจ๊ะ!"
        }
      });
    }

    const studentSummaries = students.map((s, index) => ({
      index: index + 1,
      school: s.school,
      grade: s.grade,
      characterClass: s.aiReport?.characterClass || "นักสำรวจใจแป๋ว",
      dominantRiasec: Object.entries(s.metrics.riasec).sort((a: any, b: any) => b[1]-a[1])[0]?.[0] || "S",
      strengths: s.aiReport?.strengths?.slice(0,2) || [],
      careerField: s.aiReport?.careers?.[0]?.name || "ยังมองไม่เห็นเส้นทาง"
    }));

    const schema: ResponseSchema = {
      type: SchemaType.OBJECT,
      properties: {
        cohortInsight: { type: SchemaType.STRING },
        dominantArchetype: { type: SchemaType.STRING },
        coachingActivities: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              title: { type: SchemaType.STRING },
              duration: { type: SchemaType.STRING },
              objective: { type: SchemaType.STRING },
              stepByStep: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
              guidingQuestions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
            },
            required: ["title", "duration", "objective", "stepByStep", "guidingQuestions"]
          }
        },
        kruDenLetter: { type: SchemaType.STRING }
      },
      required: ["cohortInsight", "dominantArchetype", "coachingActivities", "kruDenLetter"]
    };

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-pro",
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
      systemInstruction: "You are ครูเด่น, a wise, deeply loving guidance counselor who translates raw psychometric data into warm heart-centered youth support plans."
    });

    const prompt = `
You are ครูเด่น (Facilitator สายอบอุ่น เชื่อมใจ) - A kind, compassionate, and highly experienced high-school guidance counselor and life coach.
You have been given a cohort of grade 9 (ม.3) students who just completed their interactive career discovery quest. 

Here is the data for active student participants:
${JSON.stringify(studentSummaries, null, 2)}

Please perform a deep, warm, and highly professional Cohort Coaching Analysis (วิเคราะห์พลังกลุ่มดวงดาว).
Write your results STRICTLY in Thai language. Use compassionate, slow, empathetic guiding tones (e.g. "ครูเด่นมองเห็นว่า...", "ไม่เป็นไรนะ", "ค่อยๆ ปลิวใจไป...", "เก่งมากเลย").

Generate:
1. cohortInsight: Analysis of the dominant energetic trends, mutual strengths, and underlying hidden anxieties of this group.
2. dominantArchetype: The most prominent RIASEC profile or personality code identified.
3. coachingActivities: 3 distinct workshop activities designed specifically to engage this cohort during a 50-minute classroom coaching session.
4. kruDenLetter: A beautiful, direct letter written by Kru Den addressed to this specific cohort of students.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const data = JSON.parse(response.text());

    return NextResponse.json({ success: true, analysis: data });
  } catch (error: any) {
    console.error("Error generating group analysis:", error);
    return NextResponse.json({ error: "ครูเด่นพบสัญญาณดวงรบกวนขัดข้อง ลองวิเคราะห์ทางใจใหม่อีกรอบนะจ๊ะ" }, { status: 500 });
  }
}
