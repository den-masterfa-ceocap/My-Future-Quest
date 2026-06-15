"use strict";(()=>{var e={};e.id=465,e.ids=[465],e.modules={517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},5882:(e,t,r)=>{r.r(t),r.d(t,{headerHooks:()=>y,originalPathname:()=>$,patchFetch:()=>S,requestAsyncStorage:()=>d,routeModule:()=>m,serverHooks:()=>h,staticGenerationAsyncStorage:()=>l,staticGenerationBailout:()=>g});var a={};r.r(a),r.d(a,{POST:()=>u});var s=r(5419),o=r(9108),n=r(9678),i=r(973),c=r(8070);let p=new i.$D(process.env.GEMINI_API_KEY||"");async function u(e){try{let{name:t,school:r,grade:a,answers:s,metrics:o}=await e.json(),n={type:i.XQ.OBJECT,properties:{characterClass:{type:i.XQ.STRING},strengths:{type:i.XQ.ARRAY,items:{type:i.XQ.STRING}},careers:{type:i.XQ.ARRAY,items:{type:i.XQ.OBJECT,properties:{name:{type:i.XQ.STRING},reason:{type:i.XQ.STRING}},required:["name","reason"]}},kruDenMessage:{type:i.XQ.STRING}},required:["characterClass","strengths","careers","kruDenMessage"]},u=p.getGenerativeModel({model:"gemini-1.5-flash",generationConfig:{responseMimeType:"application/json",responseSchema:n},systemInstruction:"You are ครูเด่น, a wise, deeply loving guidance counselor who translates raw psychometric data into warm heart-centered youth support plans."}),m=`
คุณคือ "ครูเด่น" ผู้เชี่ยวชาญด้านการแนะแนวและจิตวิทยาการศึกษา (Facilitator สายอบอุ่น เชื่อมใจ)
นี่คือข้อมูลการประเมินของนักเรียน:
ชื่อ: ${t}
โรงเรียน: ${r} ชั้น: ${a}

คำตอบจากแบบสอบถาม:
- งานอดิเรก: ${s.hobby}
- กิจกรรมที่ทำแล้วลืมเวลา: ${s.absorbingActivity}
- สิ่งที่ค้นหาใน YouTube/TikTok: ${s.youtubeSearch}
- คุณค่าที่ยึดถือ: ${s.coreValue}
- ความภูมิใจ: ${s.proudestMoment}
- ปัญหาโลกที่อยากแก้: ${s.worldProblem}
- จุดแข็งที่เลือกเอง: ${s.selectedStrengths.join(", ")}

คะแนนเชิงจิตวิทยา (0-100):
- MBTI Metrics: E/I=${o.mbti.ei}, S/N=${o.mbti.sn}, T/F=${o.mbti.tf}, J/P=${o.mbti.jp}
- RIASEC Metrics: R=${o.riasec.R}, I=${o.riasec.I}, A=${o.riasec.A}, S=${o.riasec.S}, E=${o.riasec.E}, C=${o.riasec.C}

จงวิเคราะห์ผลประเมินรายบุคคลเพื่อแนะแนวเส้นทางการศึกษาและอาชีพ:
1. characterClass: ตั้งชื่อคลาสอาชีพที่สร้างสรรค์ในโลกดวงดาว (เช่น จอมเวทย์แห่งการเยียวยา, อัศวินนักบุกเบิกเทคโนโลยี)
2. strengths: สรุปจุดแข็งเด่น 3 อย่าง
3. careers: แนะนำ 3 อาชีพในโลกความจริง พร้อมเหตุผลสั้นๆ ที่เชื่อมโยงกับบุคลิกภาพ
4. kruDenMessage: ข้อความจากครูเด่นที่อบอุ่น สร้างแรงบันดาลใจ และเป็นรูปธรรม (ตอบเป็นภาษาไทย)
    `,d=await u.generateContent(m),l=await d.response,h=JSON.parse(l.text());return c.Z.json(h)}catch(e){return console.error("Gemini Error:",e),c.Z.json({error:"ครูเด่นพบสัญญาณดวงรบกวนขัดข้อง ลองวิเคราะห์ใหม่อีกรอบนะลูก"},{status:500})}}let m=new s.AppRouteRouteModule({definition:{kind:o.x.APP_ROUTE,page:"/api/recommendation/route",pathname:"/api/recommendation",filename:"route",bundlePath:"app/api/recommendation/route"},resolvedPagePath:"E:\\00.1_DenD3v_AI\\denmasterfa_01.my_future_quest\\app\\api\\recommendation\\route.ts",nextConfigOutput:"",userland:a}),{requestAsyncStorage:d,staticGenerationAsyncStorage:l,serverHooks:h,headerHooks:y,staticGenerationBailout:g}=m,$="/api/recommendation/route";function S(){return(0,n.patchFetch)({serverHooks:h,staticGenerationAsyncStorage:l})}}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),a=t.X(0,[638,206,973],()=>r(5882));module.exports=a})();