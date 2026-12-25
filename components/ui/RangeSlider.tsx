import type { CSSProperties } from "react";

interface RangeSliderProps {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  className?: string;
  onChange: (value: number) => void;
}

export function RangeSlider({ id, label, value, display, min, max, step, className, onChange }: RangeSliderProps) {
  const fill = Math.min(Math.max(((value - min) / (max - min)) * 100, 0), 100);
  return (
    <div className={className ? `payment-field ${className}` : "payment-field"}>
      <div className="payment-field-top">
        <label htmlFor={id}>{label}</label>
        <span>{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ "--payment-fill": `${fill}%` } as CSSProperties}
      />
    </div>
  );
}
