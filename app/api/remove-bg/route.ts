import { NextRequest, NextResponse } from "next/server";
import { uploadBuffer } from "@/lib/cloudinary";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("image") as File | null;
    if (!file) return NextResponse.json({ message: "No file provided" }, { status: 400 });

    if (!/(png|jpe?g)/i.test(file.type)) {
      return NextResponse.json({ message: "Only PNG or JPEG allowed" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const inputBuffer = Buffer.from(arrayBuffer);
    if (inputBuffer.byteLength > 10 * 1024 * 1024) {
      return NextResponse.json({ message: "File too large (max 10MB)" }, { status: 400 });
    }

    // Forward to local rembg FastAPI
    const forward = new FormData();
    forward.append("image", new Blob([inputBuffer], { type: file.type }), file.name);

    const base = process.env.REMBG_URL || "http://localhost:5000";
    const resp = await fetch(`${base}/removebg`, {
      method: "POST",
      body: forward,
      // Avoid keep-alive issues on some local setups
      headers: { Connection: "close" },
    });
    if (!resp.ok) {
      const text = await resp.text();
      return NextResponse.json({ message: "rembg service failed", details: text }, { status: 502 });
    }
    const processedArrayBuffer = await resp.arrayBuffer();
    const processedBuffer = Buffer.from(processedArrayBuffer);

    const originalUpload = await uploadBuffer(inputBuffer, file.name || "original.png");
    const processedUpload = await uploadBuffer(processedBuffer, (file.name || "image").replace(/\.[^.]+$/, "") + "-nobg.png");

    // Optionally still insert a lightweight DB record for audit/logging if desired
    // Skipping DB persistence of BLOBs per Cloudinary switch

    return NextResponse.json({
      success: true,
      originalUrl: originalUpload.url,
      processedUrl: processedUpload.url,
      originalPublicId: originalUpload.public_id,
      processedPublicId: processedUpload.public_id,
      fileName: file.name,
    });
  } catch (e: any) {
    console.error("/api/remove-bg error:", e);
    return NextResponse.json({ message: e?.message || "Unexpected error", stack: e?.stack }, { status: 500 });
  }
}


