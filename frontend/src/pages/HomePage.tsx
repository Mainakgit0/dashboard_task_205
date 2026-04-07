import React from "react";
import { Link } from "react-router-dom";
import { Activity, BookOpen, Clock, FileBarChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

export function HomePage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-10 min-h-screen text-foreground">
      <div className="flex items-center justify-between space-y-2 mb-10 pb-4">
        <h2 className="text-4xl font-extrabold tracking-tight flex items-center gap-3 drop-shadow-sm">
          <Activity className="h-10 w-10 text-primary animate-pulse" />
          System Modules
        </h2>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Link to="/exam" className="group">
          <Card className="flex flex-col min-h-[250px] transition-all hover:shadow-lg hover:border-primary/50 cursor-pointer">
            <CardHeader className="flex-1 flex flex-col items-center justify-center text-center">
              <BookOpen className="h-16 w-16 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <CardTitle className="text-2xl">Exam Management</CardTitle>
              <CardDescription className="mt-2 text-base">View Stock Indicator (Answer Books / Grade Cards)</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/dvs" className="group">
          <Card className="flex flex-col min-h-[250px] transition-all hover:shadow-lg hover:border-primary/50 cursor-pointer">
            <CardHeader className="flex-1 flex flex-col items-center justify-center text-center">
              <FileBarChart className="h-16 w-16 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <CardTitle className="text-2xl">DVS Center</CardTitle>
              <CardDescription className="mt-2 text-base">Coursewise Evaluation Trend over time</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/fee" className="group">
          <Card className="flex flex-col min-h-[250px] transition-all hover:shadow-lg hover:border-primary/50 cursor-pointer">
            <CardHeader className="flex-1 flex flex-col items-center justify-center text-center">
              <Clock className="h-16 w-16 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <CardTitle className="text-2xl">Fee Management</CardTitle>
              <CardDescription className="mt-2 text-base">Time-based Fee Collection Analytics</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
