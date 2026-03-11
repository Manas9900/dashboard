import { Activity } from "lucide-react"
import Image from "next/image"

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 lg:px-8 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-2xl blur-xl" />
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm shadow-lg shadow-primary/20">
                <Image
                  src="/images/rankethon-logo.png"
                  alt="Rankethon Logo"
                  width={56}
                  height={56}
                  className="object-contain p-1"
                />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-3 tracking-tight">
                Rankethon
                <span className="text-primary">Operations</span>
              </h1>
              <p className="text-muted-foreground text-sm font-medium tracking-wide">
                AI & Robotics Education Program
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/50 backdrop-blur-sm border border-border">
            <Activity className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">Live Dashboard</span>
          </div>
        </div>
      </div>
    </header>
  )
}
