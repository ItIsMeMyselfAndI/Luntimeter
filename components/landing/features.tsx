"use client";

import {
  BarChart3,
  Database,
  FileText,
  Smartphone,
  Users,
  Lock,
  LucideIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { cn } from "@/lib/utils";

const cardDetails = [
  {
    icon: BarChart3,
    title: "Centralized Dashboard",
    desc: "View project performance and ESG progress at a glance",
  },
  {
    icon: FileText,
    title: "Automated Reports",
    desc: "Generate PDF and visual summaries ready for investor or auditor submission",
  },
  {
    icon: Users,
    title: "Role-Based Access",
    desc: "Define permissions for Project Managers, Accountants, and Suppliers",
  },
  {
    icon: Database,
    title: "Data Backup & Security",
    desc: "Secure storage with version control and access tracking",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Manage your projects anytime, on any device",
  },
  {
    icon: Lock,
    title: "Compliance Ready",
    desc: "Built-in templates for industry standards and regulations",
  },
];

export const Features = () => {
  return (
    <section
      id="features"
      className="text-foreground py-20 sm:py-32 relative overflow-hidden bg-transparent"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative space-y-10 sm:space-y-16 md:space-y-20">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2
            className={cn(
              "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight",
              "bg-gradient-to-r from-emerald-400 via-green-400 to-lime-300",
              "bg-clip-text text-transparent",
              "text-left sm:text-center",
            )}
          >
            Everything You Need in One Platform
          </h2>
          <p
            className={cn(
              "text-md md:text-lg text-muted-foreground leading-relaxed",
              "text-left sm:text-center",
            )}
          >
            Designed for sustainability and efficiency — VerdePM brings all your
            project essentials under one green roof.
          </p>
        </div>

        {/* Feature Cards */}
        <div
          className={cn(
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
            "gap-4 lg:gap-6 xl:gap-8",
          )}
        >
          {cardDetails.map((deets, index) => {
            const CardIcon: LucideIcon = deets.icon;
            return (
              <Card
                key={index}
                className={cn(
                  "border border-primary/20 bg-card/30",
                  "hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]",
                  "transition-all duration-300 group",
                  "p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8 justify-center h-full",
                  "space-y-2 md:space-y-4 lg:space-y-5 xl:space-y-6",
                )}
              >
                <CardHeader
                  className={cn(
                    "gap-2 md:gap-3 lg:gap-4 p-0",
                    "flex-row sm:flex-col",
                    "items-center sm:items-start",
                  )}
                >
                  <div
                    className={cn(
                      "rounded-sm sm:rounded-lg md:rounded-xl bg-emerald-500/10",
                      "group-hover:bg-emerald-500/20 transition-colors",
                      "p-2 sm:p-3 md:p-4 w-fit",
                      "border-1 border-emerald-500",
                    )}
                  >
                    <CardIcon className="size-4 md:size-5 xl:size-6 text-emerald-500" />
                  </div>
                  <CardTitle
                    className={cn(
                      "text-foreground p-0",
                      "text-base sm:text-lg md:text-xl xl:text-2xl",
                    )}
                  >
                    {deets.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <CardDescription
                    className={cn(
                      "text-muted-foreground p-0",
                      "text-sm md:text-base xl:text-lg",
                    )}
                  >
                    {deets.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
