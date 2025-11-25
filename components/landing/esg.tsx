"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CheckCircle2, Leaf, LucideIcon, Shield, Users } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "../ui/accordion";

const cardDetails = [
  {
    icon: Leaf,
    title: "Environment (E)",
    desc: "Input electricity, fuel, water, and waste data per phase.",
    list: [
      "Energy consumption tracking",
      "Water usage monitoring",
      "Waste management logs",
    ],
  },
  {
    icon: Users,
    title: "Social (S)",
    desc: "Log labor hours, safety records, and community activities.",
    list: [
      "Labor hours documentation",
      "Safety incident tracking",
      "Community engagement logs",
    ],
  },
  {
    icon: Shield,
    title: "Governance (G)",
    desc: "Manage compliance records, audit trails, and ethical sourcing documentation.",
    list: [
      "Compliance management",
      "Audit trail tracking",
      "Ethical sourcing records",
    ],
  },
];

export const ESG = () => {
  return (
    <section className="text-foreground py-20 sm:py-32 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative space-y-10 sm:space-y-16 md:space-y-20">
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2
            className={cn(
              "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight",
              "bg-gradient-to-r from-emerald-400 via-green-500 to-lime-400",
              "bg-clip-text text-transparent",
              "text-left sm:text-center",
            )}
          >
            Turn Sustainability into Measurable Progress
          </h2>
          <p
            className={cn(
              "text-md md:text-lg text-muted-foreground leading-relaxed",
              "text-left sm:text-center",
            )}
          >
            ESG data doesn&apos;t have to be complicated.{" "}
            <span className="text-emerald-500 font-semibold">VerdePM</span>{" "}
            simplifies tracking by dividing metrics into three intuitive tabs.
          </p>
        </div>

        {/* ESG Cards */}
        {/* desktop view */}
        <div
          className={cn(
            "hidden md:grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
            "gap-4 lg:gap-6 xl:gap-8",
          )}
        >
          {cardDetails.map((deets, i) => {
            const CardIcon: LucideIcon = deets.icon;
            return (
              <Card
                key={i}
                className={cn(
                  "border border-border bg-card",
                  "hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]",
                  "transition-all duration-300 group",
                  "p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8 justify-center h-full",
                  "space-y-2 lg:space-y-3 xl:space-y-4",
                )}
              >
                <CardHeader
                  className={cn(
                    "gap-2 p-0",
                    "flex-row md:flex-col",
                    "items-center md:items-start",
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
                    <CardIcon className="size-4 sm:size-5 md:size-6 lg:size-7 xl:size-8 text-emerald-500" />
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
                <CardContent
                  className={cn(
                    "text-muted-foreground p-0",
                    "flex flex-col gap-2 md:gap-4",
                  )}
                >
                  <p>{deets.desc}</p>
                  <ul className="space-y-2 ml-4">
                    {deets.list.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* mobile view */}
        <Accordion
          type="single"
          collapsible
          className={cn("grid md:hidden", "gap-4 lg:gap-6 xl:gap-8")}
        >
          {cardDetails.map((deets, i) => {
            const CardIcon: LucideIcon = deets.icon;
            return (
              <AccordionItem
                key={i}
                value={deets.title}
                className={cn(
                  "border border-border bg-card",
                  "rounded-lg sm:rounded-xl",
                  "hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]",
                  "transition-all duration-300 group",
                  "p-4 justify-center h-full",
                  "flex flex-col gap-2",
                )}
              >
                <AccordionTrigger
                  className={cn(
                    "gap-2 p-0",
                    "flex-row items-center justify-between",
                  )}
                >
                  <div
                    className={cn(
                      "rounded-sm sm:rounded-lg md:rounded-xl bg-emerald-500/10",
                      "group-hover:bg-emerald-500/20 transition-colors",
                      "p-3 md:p-4 w-fit",
                      "border-1 border-emerald-500",
                    )}
                  >
                    <CardIcon className="size-4 sm:size-5 md:size-6 lg:size-7 xl:size-8 text-emerald-500" />
                  </div>
                  <h2
                    className={cn(
                      "text-foreground p-0",
                      "text-base sm:text-lg md:text-xl xl:text-2xl",
                    )}
                  >
                    {deets.title}
                  </h2>
                </AccordionTrigger>
                <AccordionContent
                  className={cn(
                    "text-muted-foreground p-0",
                    "flex flex-col gap-2",
                  )}
                >
                  <p>{deets.desc}</p>
                  <ul className="space-y-2 ml-4">
                    {deets.list.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
};
