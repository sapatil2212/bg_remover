import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import sharp from "sharp";

export const runtime = "nodejs";
export const maxDuration = 60;

function getExtFromMime(mime: string | null): string {
  if (!mime) return "png";
  if (mime.includes("png")) return "png";
  if (mime.includes("jpeg") || mime.includes("jpg")) return "jpeg";
  if (mime.includes("webp")) return "webp";
  return "png";
}

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("image") as File | null;
    if (!file) return NextResponse.json({ message: "No file provided" }, { status: 400 });

    const arrayBuffer = await file.arrayBuffer();
    const inputBuffer = Buffer.from(arrayBuffer);
    const mime = file.type || "image/png";
    const ext = getExtFromMime(mime);

    if (inputBuffer.byteLength > 10 * 1024 * 1024) {
      return NextResponse.json({ message: "File too large (max 10MB)" }, { status: 400 });
    }

    // Ensure proper format for remove.bg (png recommended)
    const pngBuffer = await sharp(inputBuffer).png().toBuffer();

    // Call remove.bg API
    const apiKey = process.env.REMOVE_BG_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ message: "Missing REMOVE_BG_API_KEY" }, { status: 500 });
    }

    const formData = new FormData();
    formData.append("image_file", new Blob([pngBuffer], { type: "image/png" }), "upload.png");
    formData.append("size", "auto");

    const resp = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: {
        "X-Api-Key": apiKey,
      },
      body: formData,
    });

    if (!resp.ok) {
      const errText = await resp.text();
      return NextResponse.json({ message: "Remove.bg failed", details: errText }, { status: 502 });
    }
    const processedArrayBuffer = await resp.arrayBuffer();
    const processedBuffer = Buffer.from(processedArrayBuffer);

    const record = await prisma.processedImage.create({
      data: {
        originalName: file.name || `upload.${ext}`,
        originalImage: inputBuffer,
        processedImage: processedBuffer,
        imageFormat: "png",
      },
      select: { id: true },
    });

    return NextResponse.json({ id: record.id, success: true });
  } catch (e: any) {
    return NextResponse.json({ message: e?.message || "Unexpected error" }, { status: 500 });
  }
}


