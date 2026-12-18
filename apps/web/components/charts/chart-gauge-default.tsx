"use client";

import { TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Gauge } from "@/components/ui/charts";

/** $428K of a $650K run-rate target. */
const runRate = 428_000;
const target = 650_000;
const attainment = Math.round((runRate / target) * 100);

const currency = {
  currency: "USD",
  maximumFractionDigits: 0,
  style: "currency",
} as const;

export const ChartGaugeDefault = () => (
  <Card>
    <CardHeader>
      <CardTitle>Gauge</CardTitle>
      <CardDescription>ARR run rate against the 2026 target</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="mx-auto w-full max-w-sm">
        <Gauge
          ariaLabel="Gauge"
          centerValue={runRate}
          defaultLabel="ARR run rate"
          formatOptions={currency}
          inactiveFillOpacity={0.4}
          spacing={25}
          value={attainment}
        />
      </div>
    </CardContent>
    <CardFooter className="flex-col items-start gap-2 text-sm">
      <div className="flex gap-2 font-medium leading-none">
        {attainment}% of the $650K target{" "}
        <TrendingUp aria-hidden="true" className="size-4" />
      </div>
      <div className="text-muted-foreground leading-none">
        Annualised from November 2026 billing
      </div>
    </CardFooter>
  </Card>
);

export default ChartGaugeDefault;
