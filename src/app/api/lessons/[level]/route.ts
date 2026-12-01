import { NextResponse } from "next/server";
import { getLesson } from "@/data/lessons";
export async function GET(_:Request,{params}:{params:{level:string}}){
  const level=Number(params.level);
  if(!Number.isInteger(level)||level<1||level>30) return NextResponse.json({error:"Level tidak valid"},{status:400});
  return NextResponse.json({lesson:getLesson(level)});
}
