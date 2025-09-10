"use client";
import { useState } from "react";
import UploadZone from "@/components/UploadZone";
import ResultCompare from "@/components/ResultCompare";

export default function HomePage() {
  const [result, setResult] = useState<{ originalUrl: string; processedUrl: string; originalName: string } | null>(null);

  const processedUrl = result?.processedUrl || "";
  const originalUrl = result?.originalUrl || "";

  const onDownload = async () => {
    if (!result) return;
    const res = await fetch(result.processedUrl);
    const blob = await res.blob();
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    const base = result.originalName.replace(/\.[^.]+$/, "");
    a.download = `${base}-nobg.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex flex-col gap-10">
      <section className="flex flex-col items-center gap-6 pt-10 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
          <span>PixelWizard</span>
          <span>—</span>
          <span>AI Background Remover</span>
        </div>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Remove Image Backgrounds Instantly
        </h1>
        <p className="max-w-2xl text-white/70">
          Upload an image and let AI work its magic. Download in original resolution.
        </p>
      </section>

      <UploadZone onUploaded={setResult} />

      {result && (
        <section className="flex flex-col gap-4">
          <ResultCompare originalUrl={originalUrl} processedUrl={processedUrl} />
          <div className="flex justify-end">
            <button onClick={onDownload} className="rounded-lg bg-violet-600 px-4 py-2 font-medium text-white hover:bg-violet-500">
              Download
            </button>
          </div>
        </section>
      )}
    </main>
  );
}


