import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const rowProcessed = await prisma.processedImage.findUnique({ where: { id } });
  const rowImage = await prisma.image.findUnique({ where: { id: Number(id) } }).catch(() => null);
  const buf = (rowProcessed?.processedImage as unknown as Buffer | undefined) ?? (rowImage?.processed_image as unknown as Buffer | undefined);
  if (!buf) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(buf, {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `attachment; filename=processed-${id}.png`,
      "Cache-Control": "no-store",
    },
  });
}


