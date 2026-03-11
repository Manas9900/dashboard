import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, TrendingUp, Sparkles } from "lucide-react"

const groupMetrics = [
  { label: "Students per group", value: "5", unit: "students" },
  { label: "Revenue per group", value: "4,995", unit: "Rs" },
  { label: "Total cost per group", value: "2,350", unit: "Rs" },
  { label: "Net per group", value: "2,645", unit: "Rs", highlight: true },
]

export function GroupEconomics() {
  return (
    <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-border/50">
      <div className="absolute inset-0 bg-gradient-to-br from-chart-5/5 to-transparent" />
      <CardHeader className="relative">
        <CardTitle className="text-lg flex items-center gap-3 font-semibold">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-chart-5/20">
            <Users className="w-5 h-5 text-chart-5" />
          </div>
          Group Economics
          <span className="ml-auto text-sm font-normal text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
            5 Students
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <div className="grid grid-cols-2 gap-4">
          {groupMetrics.map((metric) => (
            <div 
              key={metric.label} 
              className={`relative overflow-hidden p-4 rounded-xl ${
                metric.highlight 
                  ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25" 
                  : "bg-secondary/40 backdrop-blur-sm border border-border/50"
              }`}
            >
              {metric.highlight && (
                <div className="absolute top-2 right-2">
                  <Sparkles className="w-4 h-4 text-primary-foreground/60" />
                </div>
              )}
              <p className={`text-sm ${metric.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {metric.label}
              </p>
              <p className={`text-2xl font-bold mt-2 ${metric.highlight ? "text-primary-foreground" : "text-foreground"}`}>
                {metric.unit === "Rs" ? `Rs${metric.value}` : metric.value}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-6 p-4 bg-accent/10 border border-accent/20 rounded-xl">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/20">
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Profit Margin</p>
            <p className="text-xl font-bold text-accent">53%</p>
          </div>
          <p className="ml-auto text-sm text-muted-foreground">per student group</p>
        </div>
      </CardContent>
    </Card>
  )
}
