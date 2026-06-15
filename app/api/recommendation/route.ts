import { GoogleGenerativeAI, SchemaType, ResponseSchema } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const studentData = await req.json();
    const { name, school, grade, answers, metrics } = studentData;
    
    const schema: ResponseSchema = {
      type: SchemaType.OBJECT,
      properties: {
        characterClass: { type: SchemaType.STRING },
        strengths: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        careers: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              name: { type: SchemaType.STRING },
              reason: { type: SchemaType.STRING }
            },
            required: ["name", "reason"]
          }
        },
        kruDenMessage: { type: SchemaType.STRING }
      },
      required: ["characterClass", "strengths", "careers", "kruDenMessage"]
    };

    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
      systemInstruction: "You are ครูเด่น, a wise, deeply loving guidance counselor who translates raw psychometric data into warm heart-centered youth support plans."
    });

    const prompt = `
คุณคือ "ครูเด่น" ผู้เชี่ยวชาญด้านการแนะแนวและจิตวิทยาการศึกษา (Facilitator สายอบอุ่น เชื่อมใจ)
นี่คือข้อมูลการประเมินของนักเรียน:
ชื่อ: ${name}
โรงเรียน: ${school} ชั้น: ${grade}

คำตอบจากแบบสอบถาม:
- งานอดิเรก: ${answers.hobby}
- กิจกรรมที่ทำแล้วลืมเวลา: ${answers.absorbingActivity}
- สิ่งที่ค้นหาใน YouTube/TikTok: ${answers.youtubeSearch}
- คุณค่าที่ยึดถือ: ${answers.coreValue}
- ความภูมิใจ: ${answers.proudestMoment}
- ปัญหาโลกที่อยากแก้: ${answers.worldProblem}
- จุดแข็งที่เลือกเอง: ${answers.selectedStrengths.join(", ")}

คะแนนเชิงจิตวิทยา (0-100):
- MBTI Metrics: E/I=${metrics.mbti.ei}, S/N=${metrics.mbti.sn}, T/F=${metrics.mbti.tf}, J/P=${metrics.mbti.jp}
- RIASEC Metrics: R=${metrics.riasec.R}, I=${metrics.riasec.I}, A=${metrics.riasec.A}, S=${metrics.riasec.S}, E=${metrics.riasec.E}, C=${metrics.riasec.C}

จงวิเคราะห์ผลประเมินรายบุคคลเพื่อแนะแนวเส้นทางการศึกษาและอาชีพ:
1. characterClass: ตั้งชื่อคลาสอาชีพที่สร้างสรรค์ในโลกดวงดาว (เช่น จอมเวทย์แห่งการเยียวยา, อัศวินนักบุกเบิกเทคโนโลยี)
2. strengths: สรุปจุดแข็งเด่น 3 อย่าง
3. careers: แนะนำ 3 อาชีพในโลกความจริง พร้อมเหตุผลสั้นๆ ที่เชื่อมโยงกับบุคลิกภาพ
4. kruDenMessage: ข้อความจากครูเด่นที่อบอุ่น สร้างแรงบันดาลใจ และเป็นรูปธรรม (ตอบเป็นภาษาไทย)
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const data = JSON.parse(response.text());

    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Gemini Error:", error);
    return NextResponse.json({ error: "ครูเด่นพบสัญญาณดวงรบกวนขัดข้อง ลองวิเคราะห์ใหม่อีกรอบนะลูก" }, { status: 500 });
  }
}
