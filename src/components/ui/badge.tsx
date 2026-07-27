"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@radix-ui/react-badge";

/**
 * Wrapper around Radix UI's Badge component.
 * Handles class merging and preserves all props.
 */
export function Badge(props: any) {
  const { className, children, ...rest } = props;
  return (
    <Badge className={cn("text-inherit", className)} {...rest}>
      {children}
    </Badge>
  );
}

export default Badge;