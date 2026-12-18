"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ComplianceTrendPoint } from "@/types";

type ComplianceTrendChartProps = {
  data: ComplianceTrendPoint[];
  ariaLabel: string;
};

/** 6-month partner compliance trend line chart built with Recharts. */
export function ComplianceTrendChart({ data, ariaLabel }: ComplianceTrendChartProps) {
  return (
    <div className="h-36 w-full" role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
          <CartesianGrid vertical={false} stroke="#E2E8F0" strokeWidth={1} />
          <XAxis
            dataKey="month"
            axisLine={{ stroke: "#CBD5E1" }}
            tickLine={false}
            tick={{ fill: "#475569", fontSize: 11, fontFamily: "Inter Variable, Inter, sans-serif" }}
            dy={6}
          />
          <YAxis
            domain={[60, 100]}
            ticks={[70, 85, 100]}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
            tick={{ fill: "#64748B", fontSize: 11, fontFamily: "Inter Variable, Inter, sans-serif" }}
          />
          <Tooltip
            formatter={(value) => [`${value}%`, "Compliance score"]}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              borderColor: "#E2E8F0",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#0F172A",
              boxShadow: "0 1px 2px 0 rgb(15 23 42 / 0.06)",
            }}
            labelStyle={{ color: "#475569", fontWeight: 500, marginBottom: "2px" }}
          />
          <Line
            type="linear"
            dataKey="score"
            stroke="#2563EB"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#FFFFFF", stroke: "#2563EB", strokeWidth: 2 }}
            activeDot={{ r: 5, fill: "#2563EB", stroke: "#FFFFFF", strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
