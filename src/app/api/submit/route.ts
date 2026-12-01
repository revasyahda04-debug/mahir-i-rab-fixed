import { NextResponse } from "next/server";
import { getLesson } from "@/data/lessons";
import { evaluate, type Answer } from "@/lib/evaluate";
export async function POST(req:Request){
  try {
    const body=await req.json();
    const level=Number(body.level);
    if(!Number.isInteger(level)||level<1||level>30) return NextResponse.json({error:"Level tidak valid"},{status:400});
    const lesson=getLesson(level);
    if(!Array.isArray(body.answers)||body.answers.length!==lesson.words.length) return NextResponse.json({error:"Jawaban belum lengkap"},{status:400});
    const answers:Answer[]=body.answers.map((a:any)=>({
      role:String(a.role||""), grammaticalCase:String(a.grammaticalCase||""),
      sign:String(a.sign||""), reason:String(a.reason||"")
    }));
    return NextResponse.json(evaluate(lesson,answers));
  } catch { return NextResponse.json({error:"Permintaan tidak dapat diproses"},{status:400}); }
}
