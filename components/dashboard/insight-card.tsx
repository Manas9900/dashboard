import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, ArrowUpRight, Sparkles } from "lucide-react"

export function InsightCard() {
  return (
    <Card className="relative overflow-hidden backdrop-blur-xl border-primary/30 bg-gradient-to-r from-primary/20 via-primary/10 to-accent/10">
      {/* Animated glow effect */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
      
      <CardContent className="relative pt-6 pb-6">
        <div className="flex items-start gap-5">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/50 rounded-2xl blur-xl" />
            <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-accent/70 text-accent-foreground shadow-lg">
              <Lightbulb className="w-7 h-7" />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-xl font-bold text-foreground">Scalable Infrastructure</h3>
              <ArrowUpRight className="w-5 h-5 text-accent" />
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            </div>
            <p className="text-muted-foreground leading-relaxed text-balance">
              Reusable robotics kits allow Rankethon to scale from single-camp operations to 
              multiple simultaneous workshops with minimal additional operational cost. This 
              asset-light model enables rapid geographic expansion while maintaining healthy 
              profit margins.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
