import { NextResponse } from "next/server";
import { levels } from "@/data/lessons";
export async function GET(){ return NextResponse.json({levels}); }
