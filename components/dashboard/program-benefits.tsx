"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Bot, 
  Lightbulb, 
  Wrench, 
  Rocket, 
  TrendingUp, 
  Globe, 
  Brain,
  type LucideIcon
} from "lucide-react"

interface Benefit {
  icon: LucideIcon
  title: string
  description: string
  bgColor: string
  iconBg: string
  iconColor: string
}

const benefits: Benefit[] = [
  {
    icon: Bot,
    title: "Early Exposure to Future Tech",
    description: "Students get early exposure to AI, Machine Learning, and Robotics - essential technologies for every industry.",
    bgColor: "bg-[#c44748]/10",
    iconBg: "bg-[#c44748]/20",
    iconColor: "text-[#c44748]"
  },
  {
    icon: Wrench,
    title: "Practical Hands-On Learning",
    description: "Building robotics projects, working with sensors and controllers, testing real automation systems.",
    bgColor: "bg-[#eead58]/10",
    iconBg: "bg-[#eead58]/20",
    iconColor: "text-[#eead58]"
  },
  {
    icon: Lightbulb,
    title: "Responsible AI Usage",
    description: "Learn to use AI tools productively in studies - as a learning assistant, not a shortcut.",
    bgColor: "bg-emerald-500/10",
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400"
  },
  {
    icon: Brain,
    title: "Problem-Solving Skills",
    description: "Develop logical thinking, experimentation mindset, and engineering thinking through real projects.",
    bgColor: "bg-violet-500/10",
    iconBg: "bg-violet-500/20",
    iconColor: "text-violet-400"
  },
  {
    icon: Rocket,
    title: "Innovation & Creativity",
    description: "Design own projects, experiment with ideas, understand how technology solves real problems.",
    bgColor: "bg-cyan-500/10",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400"
  },
  {
    icon: TrendingUp,
    title: "Career Awareness",
    description: "Discover careers in AI, Robotics Engineering, Data Science, Automation and IoT.",
    bgColor: "bg-pink-500/10",
    iconBg: "bg-pink-500/20",
    iconColor: "text-pink-400"
  },
  {
    icon: Globe,
    title: "Bridging the Tech Gap",
    description: "Bringing modern technology education directly to schools in Tier-2 & Tier-3 cities.",
    bgColor: "bg-amber-500/10",
    iconBg: "bg-amber-500/20",
    iconColor: "text-amber-400"
  }
]

export function ProgramBenefits() {
  return (
    <Card className="border-border/50 bg-[rgba(20,20,30,0.8)] backdrop-blur-xl shadow-2xl">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#c44748]/20 shadow-lg shadow-[#c44748]/10">
            <Rocket className="w-5 h-5 text-[#c44748]" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold text-[#f0f0f5]">Why Rankethon?</CardTitle>
            <p className="text-sm text-[#8a8a9a]">Program Value Propositions</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className={`group relative p-5 rounded-2xl ${benefit.bgColor} border border-[rgba(100,100,120,0.2)] hover:border-[rgba(100,100,120,0.4)] transition-all duration-300 hover:scale-[1.02]`}
              >
                <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.02),transparent)] pointer-events-none" />
                <div className="relative">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${benefit.iconBg} backdrop-blur-sm mb-4`}>
                    <Icon className={`w-6 h-6 ${benefit.iconColor}`} />
                  </div>
                  <h3 className="font-semibold text-[#f0f0f5] mb-2 text-sm leading-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-[#8a8a9a] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
