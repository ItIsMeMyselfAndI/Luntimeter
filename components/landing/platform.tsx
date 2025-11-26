"use client";

import { motion } from "framer-motion";
import { Building2, Database, FileText, type LucideIcon } from "lucide-react";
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
    icon: Building2,
    title: "Unified Platform",
    desc: "A centralized system for every project management need.",
  },
  {
    icon: FileText,
    title: "Automated Reports",
    desc: "Generate compliance-ready documentation instantly.",
  },
  {
    icon: Database,
    title: "Centralized Data",
    desc: "Ensure all stakeholders work from the same reliable source.",
  },
];

export const Platform = () => {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 text-foreground transition-colors duration-300 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative space-y-10 sm:space-y-16 md:space-y-20">
        <motion.div
          className="max-w-3xl mx-auto text-center space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2
            className={cn(
              "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight",
              "bg-gradient-to-r from-emerald-400 via-green-400 to-lime-300",
              "bg-clip-text text-transparent",
              "text-left sm:text-center",
            )}
          >
            A Smarter Way to Manage Construction Projects{" "}
          </h2>
          <p
            className={cn(
              "text-md md:text-lg text-muted-foreground leading-relaxed",
              "text-left sm:text-center",
            )}
          >
            From planning to post-construction,{" "}
            <span className="font-semibold text-emerald-500">VerdePM</span>{" "}
            centralizes your workflows — enabling real-time monitoring, resource
            tracking, and ESG reporting for sustainable project success.
          </p>
        </motion.div>

        <div
          className={cn(
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
            "gap-4 lg:gap-6 xl:gap-8",
          )}
        >
          {cardDetails.map((deets, i) => {
            const CardIcon: LucideIcon = deets.icon;
            return (
              <motion.div
                className={cn(
                  i === 2
                    ? "col-span-1 sm:col-span-2 lg:col-span-1"
                    : "col-span-1",
                )}
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                viewport={{ once: true }}
              >
                <Card
                  className={cn(
                    "border border-border bg-card/30",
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
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className={cn(
            "rounded-lg sm:rounded-xl",
            "border border-border bg-card/30",
            "hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]",
            "transition-all duration-300 group",
            "p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8 justify-center h-full",
            "space-y-2 md:space-y-4 lg:space-y-5 xl:space-y-6",
          )}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p
            className={cn(
              "text-center text-muted-foreground leading-relaxed",
              "text-sm md:text-base xl:text-lg",
            )}
          >
            Built for{" "}
            <span className="font-semibold text-emerald-500">
              Project Managers
            </span>
            ,{" "}
            <span className="font-semibold text-emerald-400">
              Construction Accountants
            </span>
            , and{" "}
            <span className="font-semibold text-emerald-600">Suppliers</span> —
            ensuring every stakeholder collaborates seamlessly under one
            sustainable digital roof.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
