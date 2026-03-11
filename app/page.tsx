import { DashboardHeader } from "@/components/dashboard/header"
import { MetricsOverview } from "@/components/dashboard/metrics-overview"
import { SchoolPipeline } from "@/components/dashboard/school-pipeline"
import { ExpansionProjection } from "@/components/dashboard/expansion-projection"
import { UnitEconomics } from "@/components/dashboard/unit-economics"
import { GroupEconomics } from "@/components/dashboard/group-economics"
import { InfrastructureCapacity } from "@/components/dashboard/infrastructure-capacity"
import { InsightCard } from "@/components/dashboard/insight-card"
import { ProgramBenefits } from "@/components/dashboard/program-benefits"
import { RoboticsKitBreakdown } from "@/components/dashboard/robotics-kit-breakdown"

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Futuristic background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
      </div>
      
      {/* Grid pattern overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      <div className="relative z-10">
        <DashboardHeader />
        <div className="container mx-auto px-4 py-8 lg:px-8">
          <div className="flex flex-col gap-8">
            {/* Overview Metrics */}
            <MetricsOverview />
            
            {/* School Pipeline and Expansion */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <SchoolPipeline />
              <ExpansionProjection />
            </div>
            
            {/* Unit Economics and Group Economics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <UnitEconomics />
              <GroupEconomics />
            </div>
            
            {/* Infrastructure Capacity */}
            <InfrastructureCapacity />
            
            {/* Smart AI & Robotics Kit Breakdown */}
            <RoboticsKitBreakdown />
            
            {/* Program Benefits */}
            <ProgramBenefits />
            
            {/* Insight Card */}
            <InsightCard />
          </div>
        </div>
      </div>
    </main>
  )
}
