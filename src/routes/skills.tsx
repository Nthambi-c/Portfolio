import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components ui/card";
import { Progress } from "@/components ui/progress";
import { Code, GitBranch, Database, Wrench, FileSpreadsheet, Palette } from "lucide-react";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills | Charity Nthambi" },
      { name: "description", content: "Explore Charity Nthambi's technical and soft skills in web development, version control, IT support, data operations and productivity tools." },
      { property: "og:title", content: "Skills | Charity Nthambi" },
      { property: "og:description", content: "Technical and soft skills in web development, version control, IT support and data operations." },
    ],
  }),
  component: SkillsPage,
});

const skillGroups = [
  {
    icon: <Code className="h-5 w-5 text-teal" />,
    title: "Programming & Web Development",
    skills: [
      { name: "HTML5", level: 85 },
      { name: "CSS3", level: 80 },
      { name: "JavaScript", level: 70 },
      { name: "Responsive Web Design", level: 75 },
      { name: "DOM Manipulation", level: 65 },
    ],
  },
  {
    icon: <GitBranch className="h-5 w-5 text-coral" />,
    title: "Version Control & Tools",
    skills: [
      { name: "Git", level: 70 },
      { name: "GitHub", level: 75 },
      { name: "GitHub Pages", level: 70 },
      { name: "VS Code", level: 80 },
      { name: "Canva", level: 75 },
    ],
  },
  {
    icon: <Database className="h-5 w-5 text-teal" />,
    title: "Databases & Data Operations",
    skills: [
      { name: "MySQL (Basic)", level: 60 },
      { name: "Data Entry", level: 90 },
      { name: "Data Cleaning", level: 85 },
      { name: "Data Validation", level: 80 },
      { name: "Data Annotation", level: 75 },
    ],
  },
  {
    icon: <Wrench className="h-5 w-5 text-coral" />,
    title: "IT Support",
    skills: [
      { name: "Workstation Setup", level: 85 },
      { name: "Device Configuration", level: 80 },
      { name: "Software Installation", level: 85 },
      { name: "System Updates", level: 80 },
      { name: "Basic Troubleshooting", level: 80 },
    ],
  },
  {
    icon: <FileSpreadsheet className="h-5 w-5 text-teal" />,
    title: "Productivity Tools",
    skills: [
      { name: "Microsoft Word", level: 90 },
      { name: "Microsoft Excel", level: 85 },
      { name: "Microsoft PowerPoint", level: 80 },
      { name: "Google Workspace", level: 85 },
    ],
  },
  {
    icon: <Palette className="h-5 w-5 text-coral" />,
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", level: 85 },
      { name: "Attention to Detail", level: 90 },
      { name: "Adaptability", level: 90 },
      { name: "Communication", level: 85 },
      { name: "Teamwork", level: 85 },
      { name: "Time Management", level: 80 },
    ],
  },
];

function SkillsPage() {
  return (
    <div className="bg-muted/30">
      <div className="container-page py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Skills & Abilities</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A mix of technical foundations, practical tools and interpersonal strengths gained
            through internships, contracts and self-driven learning.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <Card key={group.title} className="card-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  {group.icon}
                  {group.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-card-foreground">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
