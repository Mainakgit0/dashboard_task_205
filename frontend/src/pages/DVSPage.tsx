import React from "react";
import { DVSWidget } from "../features/dvs/components/DVSWidget";
import { Link } from "react-router-dom";
import { ArrowLeft, FileBarChart } from "lucide-react";

export function DVSPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-10 min-h-screen text-foreground max-w-5xl mx-auto">
      <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Dashboard
      </Link>
      <div className="flex items-center justify-between space-y-2 mb-10 pb-4">
        <h2 className="text-4xl font-extrabold tracking-tight flex items-center gap-3 drop-shadow-sm">
          <FileBarChart className="h-10 w-10 text-primary" />
          DVS Management
        </h2>
      </div>
      
      <div className="w-full">
        <DVSWidget />
      </div>
    </div>
  );
}
