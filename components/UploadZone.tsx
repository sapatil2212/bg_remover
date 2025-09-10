"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type UploadZoneProps = {
  onUploaded: (result: { originalUrl: string; processedUrl: string; originalName: string }) => void;
};

export default function UploadZone({ onUploaded }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (file: File) => {
    setError(null);
    setIsLoading(true);
    try {
      const form = new FormData();
      form.append("image", file);

      const res = await fetch("/api/remove-bg", {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      if (!res.ok || !data?.processedUrl) throw new Error(data?.message || "Upload failed");
      onUploaded({ originalUrl: data.originalUrl, processedUrl: data.processedUrl, originalName: file.name });
    } catch (e: any) {
      setError(e?.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
      setIsDragging(false);
    }
  }, [onUploaded]);

  const onInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onDrop(file);
  }, [onDrop]);

  const dropZoneStyles = useMemo(() => (
    `group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 ` +
    `${isDragging ? "border-violet-400/70 bg-white/5" : "border-white/10 bg-white/2"} `
  ), [isDragging]);

  return (
    <motion.div
      className={dropZoneStyles}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) onDrop(file);
      }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onInputChange}
      />
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            <p className="text-sm text-white/80">AI is working its magic...</p>
          </motion.div>
        ) : (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-4">
            <div className="rounded-full bg-white/5 p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-semibold">Upload Image</p>
              <p className="text-sm text-white/60">Drag & drop or click to select</p>
            </div>
            <button
              onClick={() => inputRef.current?.click()}
              className="rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-2 text-sm font-medium shadow hover:from-violet-400 hover:to-indigo-400"
            >
              Choose File
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {error && (
        <p className="mt-4 text-xs text-red-300">{error}</p>
      )}
    </motion.div>
  );
}


