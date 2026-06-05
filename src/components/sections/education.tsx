"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/motion/fade-in";
import { education, certifications } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="// education"
          title="Education & Certifications"
          description="Graduate study in CS plus an engineering foundation and applied AI credentials."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((ed, i) => (
            <motion.div
              key={ed.school}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/30">
                <CardContent className="p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/50 bg-background/50">
                      <GraduationCap className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-mono text-xs text-primary">
                      {ed.period}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">{ed.degree}</h3>
                  <p className="mb-1 text-sm text-muted-foreground">
                    {ed.school}
                  </p>
                  <p className="mb-3 font-mono text-xs text-muted-foreground">
                    {ed.location}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {ed.detail}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <FadeIn delay={0.2}>
          <Card className="mt-6 border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/50 bg-background/50">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold">Certifications</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <Badge
                    key={c}
                    variant="secondary"
                    className="font-mono text-xs"
                  >
                    {c}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
