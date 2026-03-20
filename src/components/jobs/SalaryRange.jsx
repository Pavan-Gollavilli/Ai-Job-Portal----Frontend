import { useMemo, useState } from "react";

const SalaryRange = ({ min = 5, max = 30, step = 1, value = 16, onChange = () => {} }) => {

  const percent = useMemo(() => {
    return ((value - min) / (max - min)) * 100;
  }, [max, min, value]);

  return (
    <div>
      <div className="relative pt-2">
        <div className="absolute left-0 right-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-slate-800" />
        <div
          className="absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-primary-500"
          style={{ width: `${percent}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="relative h-8 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:-mt-1.5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-primary-500"
        />
        
        {/* Thumb Tooltip showing current value */}
        <div 
          className="absolute -top-7 -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs font-bold text-white shadow"
          style={{ left: `calc(${percent}% + (${10 - percent * 0.2}px))` }}
        >
          ₹{value}L+
        </div>
      </div>

      <div className="mt-1 flex items-center justify-between text-sm text-slate-400">
        <span>₹{min}L</span>
        <span>₹{max}L</span>
      </div>
    </div>
  );
};

export default SalaryRange;
