'use client';
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
    { date: "2024-07-16", transactions: 23 },
    { date: "2024-07-17", transactions: 45 },
    { date: "2024-07-18", transactions: 52 },
    { date: "2024-07-19", transactions: 78 },
    { date: "2024-07-20", transactions: 65 },
    { date: "2024-07-21", transactions: 89 },
    { date: "2024-07-22", transactions: 102 },
]

const chartConfig = {
  transactions: {
    label: "Transactions",
    color: "hsl(var(--chart-1))",
  },
}

export function SystemUsageChart() {
  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>System Usage</CardTitle>
        <CardDescription>Total transactions over the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <LineChart data={chartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                />
                 <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                />
                <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <Line
                    dataKey="transactions"
                    type="monotone"
                    stroke="var(--color-transactions)"
                    strokeWidth={2}
                    dot={{
                        fill: "var(--color-transactions)",
                    }}
                    activeDot={{
                        r: 6,
                    }}
                />
            </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
