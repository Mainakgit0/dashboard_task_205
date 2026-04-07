import React, { useEffect, useState } from "react";
import { getDVSData } from "../api";
import type { DVSDataPoint } from "../api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function DVSWidget() {
  const [data, setData] = useState<DVSDataPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDVSData(2).then((res) => {
      setData(res);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading || data.length === 0) {
    return (
      <Card className="flex flex-col animate-pulse min-h-[300px]">
        <CardHeader>
          <div className="h-6 w-48 bg-muted rounded"></div>
          <div className="h-4 w-32 bg-muted rounded mt-2"></div>
        </CardHeader>
        <CardContent className="flex flex-1 items-center justify-center">
          <div className="h-full w-full bg-muted rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col min-h-[300px] transition-all hover:shadow-lg hover:border-primary/50">
      <CardHeader>
        <CardTitle>Coursewise Evaluation Trend</CardTitle>
        <CardDescription>Evaluation progress over time</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 w-full mt-4 pb-4 px-8">
        <div style={{ width: '100%', height: '500px' }}>
          <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} vertical={false} />
            <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
              itemStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              dot={{ r: 4, strokeWidth: 2, fill: "hsl(var(--background))" }}
              activeDot={{ r: 6, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
