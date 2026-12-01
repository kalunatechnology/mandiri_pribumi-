import { NextResponse } from "next/server";
import { listActiveGallery } from "@/data/repositories/gallery";

export async function GET() {
  const items = listActiveGallery();
  return NextResponse.json({ items });
}
