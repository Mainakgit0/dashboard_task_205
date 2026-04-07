import React, { useEffect, useState } from "react";
import { getExamStock } from "../api";
import type { ExamStockResponse } from "../api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export function ExamWidget() {
  const [data, setData] = useState<ExamStockResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExamStock(8).then((res) => {
      setData(res);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <Card className="flex flex-col animate-pulse min-h-[300px]">
        <CardHeader>
          <div className="h-6 w-32 bg-muted rounded"></div>
          <div className="h-4 w-48 bg-muted rounded mt-2"></div>
        </CardHeader>
        <CardContent className="flex flex-1 items-center justify-center">
          <div className="h-40 w-40 rounded-full bg-muted"></div>
        </CardContent>
      </Card>
    );
  }

  const percentage = (data.value / (data.max || 100)) * 100;
  
  let color = "#ef4444"; // red
  if (percentage >= 30 && percentage <= 70) color = "#eab308"; // yellow
  if (percentage > 70) color = "#22c55e"; // green

  const chartData = [
    { name: "Value", value: percentage, fill: color },
    { name: "Empty", value: 100 - percentage, fill: "hsl(var(--muted))" },
  ];

  return (
    <Card className="flex flex-col min-h-[300px] transition-all hover:shadow-lg hover:border-primary/50">
      <CardHeader>
        <CardTitle>Stock Indicator</CardTitle>
        <CardDescription>Answer books / Grade cards</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center justify-center relative pb-8">
        <div style={{ width: '100%', height: '450px', position: 'relative' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="100%"
                startAngle={180}
                endAngle={0}
                innerRadius="70%"
                outerRadius="100%"
                paddingAngle={0}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center">
            <span className="font-extrabold" style={{ color, fontSize: '5rem', lineHeight: '1' }}>
              {data.value}
            </span>
            <span className="text-xl text-muted-foreground font-medium mt-2">
              / {data.max}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
