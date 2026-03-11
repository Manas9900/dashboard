import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Zap, Package, Server } from "lucide-react"

const normalOperations = {
  studentsPerCamp: 150,
  studentsPerKitGroup: 5,
  kitsRequired: 40,
  costPerKit: 1820,
  totalKitInvestment: 72800,
}

const fastExpansion = {
  scenarioA: {
    title: "4 Camps Simultaneously",
    kitsRequired: 140,
    kitInvestment: 254800,
    trainerCost: 54000,
    operationsCost: 54000,
  },
  scenarioB: {
    title: "5 Camps Simultaneously",
    kitsRequired: 170,
    kitInvestment: 309400,
    trainerCost: 67500,
    operationsCost: 67500,
  },
}

export function InfrastructureCapacity() {
  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-muted-foreground" />
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Infrastructure Capacity</h2>
        </div>
        <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Normal Operations */}
        <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-border/50">
          <div className="absolute inset-0 bg-gradient-to-br from-chart-3/5 to-transparent" />
          <CardHeader className="relative">
            <CardTitle className="text-base flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-chart-3/20">
                <Package className="w-4 h-4 text-chart-3" />
              </div>
              Normal Operations
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Students per camp</span>
                <span className="font-semibold text-foreground">{normalOperations.studentsPerCamp}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Students per kit group</span>
                <span className="font-semibold text-foreground">{normalOperations.studentsPerKitGroup}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Kits required</span>
                <span className="font-semibold text-foreground">{normalOperations.kitsRequired}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Cost per kit</span>
                <span className="font-semibold text-foreground">Rs{normalOperations.costPerKit.toLocaleString()}</span>
              </div>
              <div className="mt-2 p-3 rounded-xl bg-chart-3/10 border border-chart-3/20">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Total Kit Investment</span>
                  <span className="font-bold text-chart-3 text-lg">Rs{normalOperations.totalKitInvestment.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fast Expansion - Scenario A */}
        <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-accent/30">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
          <CardHeader className="relative">
            <CardTitle className="text-base flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent/20">
                <Zap className="w-4 h-4 text-accent" />
              </div>
              <div>
                <span className="text-accent text-xs font-medium uppercase tracking-wider">Fast Expansion</span>
                <p className="text-foreground">{fastExpansion.scenarioA.title}</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Kits required</span>
                <span className="font-semibold text-foreground">{fastExpansion.scenarioA.kitsRequired}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Kit investment</span>
                <span className="font-semibold text-accent">Rs{fastExpansion.scenarioA.kitInvestment.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Trainer cost/cycle</span>
                <span className="font-semibold text-foreground">Rs{fastExpansion.scenarioA.trainerCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm py-2">
                <span className="text-muted-foreground">Operations cost/cycle</span>
                <span className="font-semibold text-foreground">Rs{fastExpansion.scenarioA.operationsCost.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fast Expansion - Scenario B */}
        <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-primary/30">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
          <CardHeader className="relative">
            <CardTitle className="text-base flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary/20">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <div>
                <span className="text-primary text-xs font-medium uppercase tracking-wider">Fast Expansion</span>
                <p className="text-foreground">{fastExpansion.scenarioB.title}</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Kits required</span>
                <span className="font-semibold text-foreground">{fastExpansion.scenarioB.kitsRequired}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Kit investment</span>
                <span className="font-semibold text-primary">Rs{fastExpansion.scenarioB.kitInvestment.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border/30">
                <span className="text-muted-foreground">Trainer cost/cycle</span>
                <span className="font-semibold text-foreground">Rs{fastExpansion.scenarioB.trainerCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm py-2">
                <span className="text-muted-foreground">Operations cost/cycle</span>
                <span className="font-semibold text-foreground">Rs{fastExpansion.scenarioB.operationsCost.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
