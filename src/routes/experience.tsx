import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components ui/card";
import { Badge } from "@/components ui/badge";
import { Briefcase, Calendar } from "lucide-react";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience | Charity Nthambi" },
      { name: "description", content: "Charity Nthambi's work experience across IT support, data annotation, data cleaning, customer service and sales roles." },
      { property: "og:title", content: "Experience | Charity Nthambi" },
      { property: "og:description", content: "Work experience across IT support, data annotation, data cleaning, customer service and sales roles." },
    ],
  }),
  component: ExperiencePage,
});

const experiences = [
  {
    role: "IT Intern",
    company: "TIFA Research",
    location: "Nairobi, Kenya",
    period: "Jan 2026 — April 2026",
    type: "Internship",
    highlights: [
      "Supported call center setup by configuring computers, installing required software and preparing user accounts.",
      "Installed and updated software applications across workstations to support project operations.",
      "Configured devices and resolved connectivity, internet and system functionality issues.",
      "Supported research teams with data entry, data organization and digital documentation.",
    ],
  },
  {
    role: "Data Annotator (Contract)",
    company: "Erud AI — through HireArt",
    location: "Remote",
    period: "2024",
    type: "Contract",
    highlights: [
      "Annotated and labeled datasets used for training artificial intelligence models.",
      "Maintained high data accuracy and consistency while meeting strict performance targets.",
      "Used digital annotation tools to categorize and structure large datasets.",
      "Collaborated with remote teams while observing confidentiality and quality standards.",
    ],
  },
  {
    role: "Data Cleaner Specialist — Lead Hub Project",
    company: "Robella Group Ltd",
    location: "Remote / Nairobi",
    period: "Oct 2024",
    type: "Contract",
    highlights: [
      "Cleaned and validated large datasets to improve accuracy and reliability.",
      "Identified and removed duplicate, incomplete and inconsistent records before analysis.",
      "Organized datasets for reporting and project analysis.",
      "Generated Excel summaries to track cleaning progress and data quality.",
    ],
  },
  {
    role: "Customer Service Attendant",
    company: "Proto Energy — Otogas",
    location: "Nairobi, Kenya",
    period: "May 2023 — Nov 2024",
    type: "Full-time",
    highlights: [
      "Managed customer transactions and inquiries in a high-volume service environment.",
      "Maintained accurate sales and transaction records using digital systems.",
      "Assisted with daily reporting and reconciliation of sales records.",
      "Promoted LPG products and services while supporting customer retention.",
    ],
  },
  {
    role: "Data Assistant (3 Contracts)",
    company: "Life Skills Promoters — KYEOP Program",
    location: "Kenya",
    period: "2020, 2021 & 2022",
    type: "Contract",
    highlights: [
      "Entered and validated training center data into the KYEOP MIS system.",
      "Maintained accurate attendance and participant records.",
      "Corrected inconsistencies in database records and prepared Excel reports.",
      "Ensured timely and accurate submission of program data.",
    ],
  },
  {
    role: "Sales Assistant",
    company: "Intersurf Cables Company",
    location: "Nairobi, Kenya",
    period: "Jan 2018 — Dec 2018",
    type: "Full-time",
    highlights: [
      "Promoted internet service packages and assisted customers in selecting suitable plans.",
      "Maintained customer records and coordinated installations with technical teams.",
      "Prepared sales reports and summaries using Microsoft Excel.",
    ],
  },
];

function ExperiencePage() {
  return (
    <div className="bg-muted/30">
      <div className="container-page py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Experience</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A diverse background in IT support, data operations, customer service and sales — all
            shaping my approach to software engineering.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-4 md:left-1/2 top-0 h-4 w-4 rounded-full border-2 border-primary bg-background md:-translate-x-1/2" />
                <div className="pl-12 md:pl-0 md:w-1/2">
                  <Card className="card-elevated h-full">
                    <CardHeader className="pb-3">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge variant="secondary" className="font-normal">{exp.type}</Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {exp.period}
                        </span>
                      </div>
                      <CardTitle className="text-lg flex items-start gap-2">
                        <Briefcase className="h-5 w-5 text-teal mt-0.5 shrink-0" />
                        <span>{exp.role}</span>
                      </CardTitle>
                      <p className="text-sm font-medium text-coral">{exp.company}</p>
                      <p className="text-xs text-muted-foreground">{exp.location}</p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, hIndex) => (
                          <li key={hIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
