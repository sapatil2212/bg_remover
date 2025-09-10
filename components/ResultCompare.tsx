"use client";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

export default function ResultCompare({
  originalUrl,
  processedUrl,
}: {
  originalUrl: string;
  processedUrl: string;
}) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-black/20">
      <ReactCompareSlider
        itemOne={<ReactCompareSliderImage src={originalUrl} alt="Original" />}
        itemTwo={<ReactCompareSliderImage src={processedUrl} alt="No BG" />}
      />
    </div>
  );
}


