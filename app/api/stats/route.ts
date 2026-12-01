import { NextResponse } from "next/server";
import { listActiveStats } from "@/data/repositories/stats";

export async function GET() {
  const stats = listActiveStats();
  return NextResponse.json({ stats });
}
