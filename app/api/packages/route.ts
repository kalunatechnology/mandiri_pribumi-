import { NextResponse } from "next/server";
import { listActivePackages } from "@/data/repositories/packages";

export async function GET() {
  const packages = listActivePackages();
  return NextResponse.json({ packages });
}
