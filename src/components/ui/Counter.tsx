"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface CounterProps {
  initialValue?: number;
  className?: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function Counter({ initialValue = 0, className }: CounterProps) {
  const [count, setCount] = useState<number>(initialValue);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <Card className={cn("w-full max-w-xs", className)}>
      <CardHeader>
        <CardTitle className="text-center">Counter</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          {/* Counter value display */}
          <div
            aria-live="polite"
            aria-label={`Counter value: ${count}`}
            style={{
              fontSize: "clamp(3rem, 10vw, 4rem)",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              minWidth: "6rem",
              textAlign: "center",
              color: count < 0 ? "#dc2626" : count > 0 ? "#16a34a" : "inherit",
              transition: "color 0.15s",
            }}
          >
            {count}
          </div>

          {/* Action buttons */}
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "center",
            }}
          >
            <Button
              variant="secondary"
              size="lg"
              onClick={decrement}
              aria-label="Decrement counter"
              style={{ fontSize: "1.5rem", fontWeight: 700, minWidth: "3rem" }}
            >
              −
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={reset}
              aria-label="Reset counter to zero"
            >
              Reset
            </Button>

            <Button
              variant="primary"
              size="lg"
              onClick={increment}
              aria-label="Increment counter"
              style={{ fontSize: "1.5rem", fontWeight: 700, minWidth: "3rem" }}
            >
              +
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export type { CounterProps };
