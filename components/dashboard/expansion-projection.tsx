"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table"
import { MapPin, ArrowUpRight } from "lucide-react"

const expansionData = [
  {
    city: "Varanasi",
    expectedSchools: "21-23",
    avgStudents: "120-180",
    estimatedStudents: "3,200",
  },
  {
    city: "Lucknow",
    expectedSchools: "44-48",
    avgStudents: "260-290",
    estimatedStudents: "12,700",
  },
  {
    city: "Prayagraj",
    expectedSchools: "17-19",
    avgStudents: "110-150",
    estimatedStudents: "2,300",
  },
]

export function ExpansionProjection() {
  return (
    <Card className="relative overflow-hidden backdrop-blur-xl bg-card border-border/50">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
      <CardHeader className="relative">
        <CardTitle className="text-lg flex items-center gap-3 font-semibold">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/20">
            <MapPin className="w-5 h-5 text-accent" />
          </div>
          Expansion Projection
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-medium">City</TableHead>
              <TableHead className="text-right text-muted-foreground font-medium">Schools</TableHead>
              <TableHead className="text-right text-muted-foreground font-medium">Avg/School</TableHead>
              <TableHead className="text-right text-muted-foreground font-medium">Est. Students</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expansionData.map((row) => (
              <TableRow key={row.city} className="border-border/30 hover:bg-secondary/30">
                <TableCell className="font-medium text-foreground">{row.city}</TableCell>
                <TableCell className="text-right text-muted-foreground">{row.expectedSchools}</TableCell>
                <TableCell className="text-right text-muted-foreground">{row.avgStudents}</TableCell>
                <TableCell className="text-right">
                  <span className="font-semibold text-primary">{row.estimatedStudents}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter className="bg-secondary/30 border-t border-border/50">
            <TableRow className="hover:bg-secondary/40">
              <TableCell colSpan={3} className="font-semibold text-foreground">
                Total Expected Students
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <ArrowUpRight className="w-4 h-4 text-chart-5" />
                  <span className="font-bold text-primary text-xl">18,200</span>
                </div>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </CardContent>
    </Card>
  )
}
