"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { PieChartIcon } from "lucide-react"

const unitEconomicsData = [
  { name: "Trainer", value: 9, amount: 90, fill: "#c44748" },
  { name: "Kit Maintenance", value: 9, amount: 90, fill: "#eead58" },
  { name: "Operations & Logistics", value: 9, amount: 90, fill: "#8a8a9a" },
  { name: "Marketing", value: 5, amount: 50, fill: "#e879a9" },
  { name: "Coordinating Teacher", value: 5, amount: 50, fill: "#4ade80" },
  { name: "School Partner", value: 10, amount: 100, fill: "#818cf8" },
]

const chartConfig = {
  value: {
    label: "Percentage",
  },
}

export function UnitEconomics() {
  return (
    <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-border/50">
      <div className="absolute inset-0 bg-gradient-to-br from-chart-6/5 to-transparent" />
      <CardHeader className="relative">
        <CardTitle className="text-lg flex items-center gap-3 font-semibold">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-chart-6/20">
            <PieChartIcon className="w-5 h-5 text-chart-6" />
          </div>
          Unit Economics
          <span className="ml-auto text-sm font-normal text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
            Rs999 Fee
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pie Chart */}
          <ChartContainer config={chartConfig} className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <ChartTooltip 
                  content={
                    <ChartTooltipContent 
                      formatter={(value, name) => [`${value}%`, name]}
                    />
                  } 
                />
                <Pie
                  data={unitEconomicsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="transparent"
                >
                  {unitEconomicsData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.fill}
                      style={{ filter: `drop-shadow(0 0 8px ${entry.fill}40)` }}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Cost Breakdown */}
          <div className="flex flex-col justify-center gap-2">
            {unitEconomicsData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm py-1">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-2.5 h-2.5 rounded-full" 
                    style={{ backgroundColor: item.fill, boxShadow: `0 0 8px ${item.fill}60` }}
                  />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-medium text-foreground">Rs{item.amount}</span>
              </div>
            ))}
            <div className="border-t border-border/50 mt-3 pt-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total Cost per Student</span>
                <span className="font-bold text-foreground">Rs470</span>
              </div>
              <div className="flex items-center justify-between mt-2 p-3 rounded-xl bg-primary/10 border border-primary/20">
                <span className="text-primary font-medium">Rankethon Share</span>
                <span className="font-bold text-primary text-2xl">Rs529</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
