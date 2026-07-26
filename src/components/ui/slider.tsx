"use client";

import { Slider as UISlider } from "@/components/ui/shadcn/slider";

export default function Slider({ 
  min, 
  max, 
  step, 
  value, 
  onChange, 
  className 
}: {
  min: number;
  max: number;
  step?: number;
  value: number | number[];
  onChange?: (value: number | number[]) => void;
  className?: string;
}) {
  const values = Array.isArray(value) ? value : [value];
  
  return (
    <UISlider
      min={min}
      max={max}
      step={step}
      value={values}
      onChange={onChange}
      className={className}
    />
  );
}