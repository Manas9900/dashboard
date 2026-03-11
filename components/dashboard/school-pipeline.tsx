"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis, Cell } from "recharts"
import { GitBranch } from "lucide-react"

const pipelineData = [
  { stage: "Schools Reached", value: 27, fill: "#8a8a9a" },
  { stage: "Interested", value: 22, fill: "#eead58" },
  { stage: "Registered", value: 14, fill: "#c44748" },
]

const chartConfig = {
  value: {
    label: "Schools",
  },
}

export function SchoolPipeline() {
  return (
    <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-border/50">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
      <CardHeader className="relative">
        <CardTitle className="text-lg flex items-center gap-3 font-semibold">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/20">
            <GitBranch className="w-5 h-5 text-primary" />
          </div>
          School Partnership Pipeline
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <ChartContainer config={chartConfig} className="h-[240px] w-full">
          <BarChart
            data={pipelineData}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 80, bottom: 10 }}
          >
            <XAxis 
              type="number" 
              domain={[0, 30]} 
              stroke="#8a8a9a"
              tick={{ fill: "#8a8a9a", fontSize: 12 }}
            />
            <YAxis 
              dataKey="stage" 
              type="category" 
              width={75}
              tick={{ fontSize: 12, fill: "#8a8a9a" }}
              stroke="#8a8a9a"
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="value" radius={[0, 12, 12, 0]} barSize={36}>
              {pipelineData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
        <div className="flex justify-center gap-8 mt-6 pt-4 border-t border-border/50">
          {pipelineData.map((item) => (
            <div key={item.stage} className="flex items-center gap-3">
              <div 
                className="w-3 h-3 rounded-full shadow-lg" 
                style={{ backgroundColor: item.fill, boxShadow: `0 0 12px ${item.fill}40` }}
              />
              <span className="text-sm text-muted-foreground">{item.stage}</span>
              <span className="text-sm font-bold text-foreground">{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
