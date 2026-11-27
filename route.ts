import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({ok:true,app:'BlogPilot AI',aiConfigured:Boolean(process.env.GEMINI_API_KEY)}); }
