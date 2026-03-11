"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Cpu, 
  Cog, 
  Radio, 
  Wrench, 
  Package, 
  ChevronDown,
  Zap,
  Car,
  Shield,
  Thermometer,
  Lightbulb,
  Navigation,
  Wifi,
  Lock
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const kitCategories = [
  {
    name: "Core Controller",
    icon: Cpu,
    color: "#c44748",
    components: [
      { name: "ESP32 (WiFi + Bluetooth)", price: 379 }
    ]
  },
  {
    name: "Robotics & Motion",
    icon: Cog,
    color: "#eead58",
    components: [
      { name: "2 Gear Motors 500rpm", price: 310 },
      { name: "Chassis & Wheels", price: 217 },
      { name: "Servo Motor (SG90)", price: 125 },
      { name: "Motor Driver (L293D)", price: 80 }
    ]
  },
  {
    name: "Sensors & Inputs",
    icon: Radio,
    color: "#4ade80",
    components: [
      { name: "Ultrasonic Sensor", price: 74 },
      { name: "IR Sensor", price: 29 },
      { name: "PIR Motion Sensor", price: 61 },
      { name: "Temperature Sensor (DHT11)", price: 61 }
    ]
  },
  {
    name: "Build Components",
    icon: Wrench,
    color: "#818cf8",
    components: [
      { name: "2 PCB Boards", price: 80 },
      { name: "Jumper Wires", price: 65 },
      { name: "12V Adapter", price: 115 },
      { name: "2 Batteries (9V)", price: 58 }
    ]
  }
]

const projects = [
  {
    name: "Obstacle Avoiding Robot",
    icon: Car,
    components: ["ESP32", "Ultrasonic Sensor", "Motor Driver L293D", "2 Gear Motors", "Chassis & Wheels", "Jumper Wires", "9V Battery"]
  },
  {
    name: "Smart Motion Detection Alarm",
    icon: Shield,
    components: ["ESP32", "PIR Sensor", "Jumper Wires", "PCB Board", "Battery"]
  },
  {
    name: "Automatic Temperature Monitoring",
    icon: Thermometer,
    components: ["ESP32", "DHT11 Sensor", "PCB Board", "Jumper Wires"]
  },
  {
    name: "Smart Light Automation",
    icon: Lightbulb,
    components: ["ESP32", "Relay Module", "Jumper Wires", "Adapter"]
  },
  {
    name: "Line Following Robot",
    icon: Navigation,
    components: ["ESP32", "IR Sensor", "Motor Driver", "Gear Motors", "Chassis"]
  },
  {
    name: "IoT Sensor Monitoring",
    icon: Wifi,
    components: ["ESP32", "Ultrasonic Sensor", "DHT11", "WiFi Module"]
  },
  {
    name: "Smart Security System",
    icon: Lock,
    components: ["ESP32", "PIR Sensor", "Ultrasonic Sensor", "Buzzer", "Battery"]
  },
  {
    name: "WiFi Controlled Robot",
    icon: Wifi,
    components: ["ESP32", "Motor Driver", "Gear Motors", "Chassis", "Battery"]
  }
]

const distributionData = [
  { name: "Trainer", percent: 9, amount: 90, color: "#c44748" },
  { name: "Kit Maintenance", percent: 9, amount: 90, color: "#eead58" },
  { name: "Operations & Logistics", percent: 9, amount: 90, color: "#8a8a9a" },
  { name: "Marketing", percent: 5, amount: 50, color: "#e879a9" },
  { name: "Coordinating Teacher", percent: 5, amount: 50, color: "#4ade80" },
  { name: "School Partner", percent: 10, amount: 100, color: "#818cf8" }
]

export function RoboticsKitBreakdown() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const selectedProjectData = projects.find(p => p.name === selectedProject)

  return (
    <div className="flex flex-col gap-8">
      {/* Section Header */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="absolute inset-0 bg-accent/30 rounded-xl blur-lg" />
          <div className="relative flex items-center justify-center w-12 h-12 rounded-xl" style={{ backgroundColor: "rgba(238, 173, 88, 0.2)" }}>
            <Package className="w-6 h-6" style={{ color: "#eead58" }} />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground tracking-tight">Smart AI & Robotics Kit Breakdown</h2>
          <p className="text-muted-foreground text-sm">Complete kit components, pricing structure, and project possibilities</p>
        </div>
      </div>

      {/* Part 1: Kit Components Table */}
      <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
        <CardHeader className="relative">
          <CardTitle className="text-lg flex items-center gap-3 font-semibold">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl" style={{ backgroundColor: "rgba(238, 173, 88, 0.2)" }}>
              <Cpu className="w-5 h-5" style={{ color: "#eead58" }} />
            </div>
            Smart AI + Robotics Kit
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <TooltipProvider>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {kitCategories.map((category) => (
                <div key={category.name} className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                    <div 
                      className="flex items-center justify-center w-8 h-8 rounded-lg"
                      style={{ backgroundColor: `${category.color}20` }}
                    >
                      <category.icon className="w-4 h-4" style={{ color: category.color }} />
                    </div>
                    <span className="font-semibold text-foreground text-sm">{category.name}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {category.components.map((component) => (
                      <Tooltip key={component.name}>
                        <TooltipTrigger asChild>
                          <div 
                            className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors py-1.5 px-2 rounded-lg hover:bg-secondary/50"
                          >
                            {component.name}
                          </div>
                        </TooltipTrigger>
                        <TooltipContent 
                          side="top"
                          className="bg-popover border border-border/50"
                        >
                          <p className="font-semibold" style={{ color: category.color }}>Rs{component.price}</p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TooltipProvider>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border/50">
            <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Kit Cost</p>
              <p className="text-2xl font-bold" style={{ color: "#c44748" }}>Rs1654</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Buffer (10%)</p>
              <p className="text-2xl font-bold" style={{ color: "#eead58" }}>Rs165</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Final Kit Cost</p>
              <p className="text-2xl font-bold text-foreground">Rs1820</p>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/30">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Per Student (5 Share)</p>
              <p className="text-2xl font-bold" style={{ color: "#c44748" }}>Rs364</p>
            </div>
          </div>

          {/* Reusable Model */}
          <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-accent/10 to-transparent border border-accent/20">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5" style={{ color: "#eead58" }} />
              <div>
                <p className="font-semibold text-foreground">Reusable Kit Model</p>
                <p className="text-sm text-muted-foreground">After reuse: <span className="font-bold" style={{ color: "#4ade80" }}>Rs80 - Rs120</span> effective cost per student</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Part 2: Pricing Structure */}
      <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
        <CardHeader className="relative">
          <CardTitle className="text-lg flex items-center gap-3 font-semibold">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl" style={{ backgroundColor: "rgba(196, 71, 72, 0.2)" }}>
              <Zap className="w-5 h-5" style={{ color: "#c44748" }} />
            </div>
            How the Rs999 Program Fee is Designed
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          {/* Horizontal Distribution Bar */}
          <div className="mb-6">
            <div className="flex h-8 rounded-full overflow-hidden">
              {distributionData.map((item, index) => (
                <div
                  key={item.name}
                  className="h-full flex items-center justify-center text-xs font-medium text-white"
                  style={{ 
                    width: `${(item.percent / 46) * 100}%`,
                    backgroundColor: item.color,
                    marginLeft: index > 0 ? '2px' : 0
                  }}
                >
                  {item.percent}%
                </div>
              ))}
              <div
                className="h-full flex items-center justify-center text-xs font-medium"
                style={{ 
                  width: `${(54 / 46) * 100}%`,
                  backgroundColor: "rgba(196, 71, 72, 0.3)",
                  marginLeft: '2px',
                  color: "#c44748"
                }}
              >
                53%
              </div>
            </div>
          </div>

          {/* Distribution Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            {distributionData.map((item) => (
              <div 
                key={item.name}
                className="p-3 rounded-xl border border-border/50"
                style={{ backgroundColor: `${item.color}10` }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-muted-foreground">{item.name}</span>
                </div>
                <p className="text-lg font-bold" style={{ color: item.color }}>Rs{item.amount}</p>
                <p className="text-xs text-muted-foreground">{item.percent}%</p>
              </div>
            ))}
          </div>

          {/* Summary Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border/50">
            <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Cost</p>
              <p className="text-2xl font-bold text-foreground">Rs470</p>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Rankethon Net</p>
              <p className="text-2xl font-bold" style={{ color: "#c44748" }}>Rs529</p>
              <p className="text-xs text-muted-foreground">per student</p>
            </div>
            <div className="p-4 rounded-xl bg-accent/10 border border-accent/30 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Group Net (5 Students)</p>
              <p className="text-2xl font-bold" style={{ color: "#eead58" }}>Rs2645</p>
              <p className="text-xs text-muted-foreground">Revenue: Rs4995</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Part 3: Project Builder */}
      <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-chart-5/5 to-transparent" />
        <CardHeader className="relative">
          <CardTitle className="text-lg flex items-center gap-3 font-semibold">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl" style={{ backgroundColor: "rgba(74, 222, 128, 0.2)" }}>
              <Cog className="w-5 h-5" style={{ color: "#4ade80" }} />
            </div>
            Robotics Projects Students Can Build
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          {/* Custom Dropdown */}
          <div className="relative mb-6">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/50 transition-colors text-foreground"
            >
              <span className="flex items-center gap-3">
                {selectedProjectData ? (
                  <>
                    <selectedProjectData.icon className="w-5 h-5" style={{ color: "#4ade80" }} />
                    {selectedProjectData.name}
                  </>
                ) : (
                  <>
                    <Cog className="w-5 h-5 text-muted-foreground" />
                    Select a project to see required components
                  </>
                )}
              </span>
              <ChevronDown 
                className={`w-5 h-5 text-muted-foreground transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
              />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-xl bg-popover border border-border/50 shadow-xl z-50 max-h-64 overflow-y-auto">
                {projects.map((project) => (
                  <button
                    key={project.name}
                    onClick={() => {
                      setSelectedProject(project.name)
                      setIsDropdownOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                      selectedProject === project.name 
                        ? 'bg-primary/20 text-foreground' 
                        : 'hover:bg-secondary/50 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <project.icon className="w-5 h-5" style={{ color: selectedProject === project.name ? "#c44748" : "#8a8a9a" }} />
                    {project.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Components Display */}
          {selectedProjectData && (
            <div className="p-6 rounded-xl bg-gradient-to-br from-chart-5/10 to-transparent border border-chart-5/20">
              <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <Package className="w-4 h-4" style={{ color: "#4ade80" }} />
                Required Components from Kit
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProjectData.components.map((component) => (
                  <span
                    key={component}
                    className="px-3 py-1.5 rounded-full text-sm font-medium border"
                    style={{ 
                      backgroundColor: "rgba(74, 222, 128, 0.1)",
                      borderColor: "rgba(74, 222, 128, 0.3)",
                      color: "#f0f0f5"
                    }}
                  >
                    {component}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Project Grid Preview */}
          {!selectedProject && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {projects.map((project) => (
                <button
                  key={project.name}
                  onClick={() => setSelectedProject(project.name)}
                  className="p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-all hover:scale-[1.02] text-left group"
                >
                  <project.icon className="w-6 h-6 mb-2 text-muted-foreground group-hover:text-primary transition-colors" />
                  <p className="text-sm font-medium text-foreground">{project.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{project.components.length} components</p>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
