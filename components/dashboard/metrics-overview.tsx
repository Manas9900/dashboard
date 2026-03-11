"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, IndianRupee, School, Building2, Target, TrendingUp } from "lucide-react"

const metrics = [
  {
    title: "Students Registered",
    value: "1,876",
    trend: "+12%",
    icon: Users,
    gradient: "from-primary/20 to-primary/5",
    iconBg: "bg-primary/20",
    iconColor: "text-primary",
    glowColor: "shadow-primary/20",
  },
  {
    title: "Revenue Generated",
    value: "₹3,75,200",
    trend: "+8%",
    icon: IndianRupee,
    gradient: "from-accent/20 to-accent/5",
    iconBg: "bg-accent/20",
    iconColor: "text-accent",
    glowColor: "shadow-accent/20",
  },
  {
    title: "Schools Reached",
    value: "27",
    trend: "+5",
    icon: School,
    gradient: "from-chart-3/20 to-chart-3/5",
    iconBg: "bg-chart-3/20",
    iconColor: "text-chart-3",
    glowColor: "shadow-chart-3/20",
  },
  {
    title: "Registered Schools",
    value: "14",
    trend: "+3",
    icon: Building2,
    gradient: "from-chart-5/20 to-chart-5/5",
    iconBg: "bg-chart-5/20",
    iconColor: "text-chart-5",
    glowColor: "shadow-chart-5/20",
  },
  {
    title: "Interested Schools",
    value: "22",
    trend: "+7",
    icon: Target,
    gradient: "from-chart-6/20 to-chart-6/5",
    iconBg: "bg-chart-6/20",
    iconColor: "text-chart-6",
    glowColor: "shadow-chart-6/20",
  },
]

export function MetricsOverview() {
  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Overview Metrics</h2>
        <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {metrics.map((metric) => (
          <Card 
            key={metric.title} 
            className={`group relative overflow-hidden backdrop-blur-xl bg-card border-border/50 hover:border-border transition-all duration-300 hover:shadow-xl ${metric.glowColor}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${metric.gradient} opacity-50`} />
            <CardContent className="relative pt-6 pb-5">
              <div className="flex flex-col gap-4">
                <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${metric.iconBg} backdrop-blur-sm`}>
                  <metric.icon className={`w-6 h-6 ${metric.iconColor}`} />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold text-foreground tracking-tight">{metric.value}</p>
                    <span className="flex items-center gap-0.5 text-xs font-medium text-chart-5">
                      <TrendingUp className="w-3 h-3" />
                      {metric.trend}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{metric.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
