import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const cutoff = new Date(Date.now() - 60 * 60 * 1000);
  const res = await prisma.processedImage.deleteMany({
    where: { createdAt: { lt: cutoff } },
  });
  return NextResponse.json({ deleted: res.count });
}


