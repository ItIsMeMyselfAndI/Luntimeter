"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Mail, Users, BarChart3, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionTrigger } from "../ui/accordion";
import { AccordionItem } from "@radix-ui/react-accordion";

const cardDetails = [
  {
    icon: Mail,
    title: "Instant Invitations",
    desc: "Invite your entire project team within seconds via email.",
    list: [
      "One-click user invitations",
      "Automatic role assignment",
      "Quick onboarding process",
    ],
  },
  {
    icon: Users,
    title: "Role Management",
    desc: "Assign permissions and manage access effortlessly.",
    list: [
      "Customizable role creation",
      "Permission-based task visibility",
      "Secure data segregation",
    ],
  },
  {
    icon: BarChart3,
    title: "Real-Time Updates",
    desc: "Keep all teams aligned with synchronized project tracking.",
    list: [
      "Live task progress",
      "Instant report generation",
      "Automated milestone notifications",
    ],
  },
];

export const Collaboration = () => {
  return (
    <section className="text-foreground py-20 sm:py-32 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative space-y-10 sm:space-y-16 md:space-y-20">
        {/* Header Section */}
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
            Connect Every Stakeholder in One Portal
          </h2>
          <p
            className={cn(
              "text-md md:text-lg text-muted-foreground leading-relaxed",
              "text-left sm:text-center",
            )}
          >
            No more scattered spreadsheets or endless email chains.{" "}
            <span className="font-semibold text-emerald-500">VerdePM</span>{" "}
            enables real-time collaboration — uniting engineers, suppliers,
            environmental officers, and project managers in one platform.
          </p>
        </motion.div>

        {/* Collaboration Cards */}
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
            "gap-4 lg:gap-6 xl:gap-8",
          )}
        >
          {cardDetails.map((deets, i) => {
            const CardIcon: LucideIcon = deets.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card
                  key={i}
                  className={cn(
                    "border",
                    i === 0 && "border-primary/30 bg-primary/5",
                    i === 1 && "border-purple-500/30 bg-purple-500/5",
                    i === 2 && "border-amber-500/30 bg-amber-500/5",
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
                        "rounded-sm sm:rounded-lg md:rounded-xl",
                        "group-hover:bg-emerald-500/20 transition-colors",
                        "p-2 sm:p-3 md:p-4 w-fit",
                        "border-1",
                        i === 0 &&
                          "border-primary/30 bg-primary/5 group-hover:bg-primary/20",
                        i === 1 &&
                          "border-purple-500/30 bg-purple-500/5 group-hover:bg-purple-500/20",
                        i === 2 &&
                          "border-amber-500/30 bg-amber-500/5 group-hover:bg-amber-500/20",
                      )}
                    >
                      <CardIcon
                        className={cn(
                          "size-4 md:size-5 xl:size-6",
                          i === 0 && "text-primary",
                          i === 1 && " text-purple-500",
                          i === 2 && "text-amber-500",
                        )}
                      />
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
                      "text-foreground/80 p-0",
                      "flex flex-col gap-2 md:gap-4",
                    )}
                  >
                    <p>{deets.desc}</p>
                    <ul className="space-y-2 ml-4">
                      {deets.list.map((item, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <CheckCircle2
                            className={cn(
                              "h-5 w-5",
                              "mt-0.5 flex-shrink-0",
                              i === 0 && "text-primary",
                              i === 1 && " text-purple-500",
                              i === 2 && "text-amber-500",
                            )}
                          />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
