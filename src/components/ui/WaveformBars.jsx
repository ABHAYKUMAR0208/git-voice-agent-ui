import React from "react";

/**
 * WaveformBars
 * A purely decorative animated waveform used in the Hero section.
 * Props:
 *   heights: number[]  – relative bar heights (1-10 scale)
 */
const DEFAULT_HEIGHTS = [3,7,4,9,5,8,3,6,9,4,7,5,3,8,4,9,5,7,3,6,8,4,7,5];

export default function WaveformBars({ heights = DEFAULT_HEIGHTS }) {
  return (
    <div className="flex items-center gap-[4px] h-full">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full bg-brand waveform-bar"
          style={{
            height: `${h * 3}px`,
            animationDelay: `${i * 0.08}s`,
            animationDuration: `${0.8 + Math.random() * 0.8}s`,
          }}
        />
      ))}
    </div>
  );
}
