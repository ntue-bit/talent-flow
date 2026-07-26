"use client";

import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";

interface SalaryRangeSliderProps {
  min: number;
  max: number;
  step?: number;
  defaultValue?: [number, number];
  onChange?: (range: [number, number]) => void;
  currency?: string;
}

export function SalaryRangeSlider({
  min,
  max,
  step = 1000,
  defaultValue,
  onChange,
  currency = "USD",
}: SalaryRangeSliderProps) {
  const [range, setRange] = useState<[number, number]>(
    defaultValue || [min, max]
  );

  const handleChange = (newRange: number[]) => {
    const updated: [number, number] = [newRange[0], newRange[1]];
    setRange(updated);
    onChange?.(updated);
  };

  const formatSalary = (value: number) => {
    if (currency === "USD") {
      return `$${value.toLocaleString()}`;
    }
    return `${value.toLocaleString()} ${currency}`;
  };

  return (
    <div className="space-y-4 w-full">
      <div className="flex justify-between text-sm font-medium text-slate-400">
        <span>{formatSalary(range[0])}</span>
        <span>{formatSalary(range[1])}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={range}
        onValueChange={handleChange}
        className="w-full"
      />
    </div>
  );
}

export default SalaryRangeSlider;