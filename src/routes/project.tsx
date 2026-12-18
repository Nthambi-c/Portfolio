import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components ui/card";
import { Badge } from "@/components ui/badge";
import { ExternalLink, Github, ShoppingBag, Code, FileCode2 } from "lucide-react";

export const Route = createFileRoute("/project")({
  head: () => ({
    meta: [
      { title: "Projects | Charity Nthambi" },
      { name: "description", content: "View Charity Nthambi's projects, including a responsive e-commerce website built with HTML, CSS and JavaScript." },
      { property: "og:title", content: "Projects | Charity Nthambi" },
      { property: "og:description", content: "View Charity Nthambi's projects, including a responsive e-commerce website built with HTML, CSS and JavaScript." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  {
    title: "E-Commerce Website",
    status: "Ongoing",
    description:
      "A responsive e-commerce platform built with HTML, CSS and JavaScript. The project features product listings, a structured navigation system and user interface components. It is managed with Git for version control and deployed via GitHub Pages.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub Pages"],
    liveUrl: "https://nthambi-c.github.io/ecommerce-website/",
    repoUrl: "https://github.com/Nthambi-c/ecommerce-website",
    icon: <ShoppingBag className="h-6 w-6 text-teal" />,
  },
  {
  title: "JavaScript Playground",
  status: "Completed",
  description:
    "A collection of interactive JavaScript applications built while learning core web development concepts. Includes a Calculator, Banking Mini App, Todo List, Greeting App, Counter, Guessing Game and Form Validation. The project demonstrates DOM manipulation, event handling, arrays, objects and Local Storage.",
  technologies: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "DOM",
    "Local Storage",
    "Git",
    "GitHub Pages",
  ],
 liveUrl: "https://nthambi-c.github.io/Javascript-Playground/",
repoUrl: "https://github.com/Nthambi-C/Javascript-Playground",
    icon: <FileCode2 className="h-6 w-6 text-teal" />,
},
{
  title: "Maas Cafe",
  status: "Ongoing",
  description:
    "A responsive café website built with Next.js, React, TypeScript and Tailwind CSS. Features an interactive menu, shopping cart and table reservation system integrated with Supabase.",
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "Git",
    "GitHub",
    "Vercel",
  ],
  liveUrl: "https://maas-cafe-three.vercel.app/",
  repoUrl: "https://github.com/Nthambi-c/maas-cafe",
  icon: <Code className="h-6 w-6 text-teal" />,
},
]

function ProjectsPage() {
  return (
    <div className="bg-muted/30">
      <div className="container-page py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Projects</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Projects I have built or am currently working on as I grow my software engineering skills.
          </p>
        </div>

        <div className="grid gap-8 max-w-4xl mx-auto">
          {projects.map((project) => (
            <Card key={project.title} className="card-elevated overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                      {project.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">{project.status}</Badge>
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="font-normal">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </Button>
                  </a>
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    <Button variant="outline" className="gap-2">
                      <Github className="h-4 w-4" /> View Code
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}

        </div>
      </div>
    </div>
  );
}
