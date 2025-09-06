"use client";

import { Bar, BarChart, CartesianGrid, Pie, PieChart, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";

const barData = [
  { month: "January", billable: 186, nonBillable: 80 },
  { month: "February", billable: 305, nonBillable: 200 },
  { month: "March", billable: 237, nonBillable: 120 },
  { month: "April", billable: 173, nonBillable: 190 },
  { month: "May", billable: 209, nonBillable: 130 },
  { month: "June", billable: 214, nonBillable: 140 },
];

const barChartConfig = {
  billable: { label: "Billable", color: "hsl(var(--primary))" },
  nonBillable: { label: "Non-billable", color: "hsl(var(--muted))" },
} as const;

const pieData = [
  { client: "Stark Industries", revenue: 275, fill: "var(--color-stark)" },
  { client: "Wayne Enterprises", revenue: 200, fill: "var(--color-wayne)" },
  { client: "Cyberdyne", revenue: 287, fill: "var(--color-cyberdyne)" },
  { client: "Ollivanders", revenue: 173, fill: "var(--color-ollivanders)" },
  { client: "Gekko & Co", revenue: 190, fill: "var(--color-gekko)" },
];

const pieChartConfig = {
  revenue: { label: "Revenue" },
  stark: { label: "Stark Industries", color: "hsl(var(--chart-1))" },
  wayne: { label: "Wayne Enterprises", color: "hsl(var(--chart-2))" },
  cyberdyne: { label: "Cyberdyne", color: "hsl(var(--chart-3))" },
  ollivanders: { label: "Ollivanders", color: "hsl(var(--chart-4))" },
  gekko: { label: "Gekko & Co", color: "hsl(var(--chart-5))" },
} as const;

export function DashboardCharts() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Billable Hours Overview</CardTitle>
          <CardDescription>Billable vs. Non-billable hours for the last 6 months.</CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          <ChartContainer config={barChartConfig} className="h-[300px] w-full">
            <ResponsiveContainer>
              <BarChart data={barData} margin={{ top: 20 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="billable" fill="var(--color-billable)" radius={4} />
                <Bar dataKey="nonBillable" fill="var(--color-nonBillable)" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="col-span-4 lg:col-span-3">
        <CardHeader>
          <CardTitle>Revenue by Client</CardTitle>
          <CardDescription>Breakdown of revenue from top clients.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          <ChartContainer config={pieChartConfig} className="mx-auto aspect-square h-[250px]">
            <ResponsiveContainer>
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="client" hideLabel />} />
                <Pie data={pieData} dataKey="revenue" nameKey="client" innerRadius={60}>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="client" />} className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center" />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
