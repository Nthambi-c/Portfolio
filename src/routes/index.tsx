import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components ui/button";
import { Badge } from "@/components ui/badge";
import { ArrowRight, Code, Database, GitBranch, Wrench } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Charity Nthambi | Aspiring Software Engineer" },
      { name: "description", content: "Portfolio of Charity Nthambi Kaunda, an aspiring Software Engineer from Nairobi, Kenya. Explore skills, projects, experience and contact details." },
      { property: "og:title", content: "Charity Nthambi | Aspiring Software Engineer" },
      { property: "og:description", content: "Portfolio of Charity Nthambi Kaunda, an aspiring Software Engineer from Nairobi, Kenya. Explore skills, projects, experience and contact details." },
      { property: "og:image", content: heroImage },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Abstract tech workspace illustration"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        </div>

        <div className="container-page relative z-10 py-20 md:py-28 lg:py-36">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-0">
              Open to Software Engineering Internships
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Hi, I'm <span className="text-teal">Charity Nthambi</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl leading-relaxed">
              A motivated Information Technology graduate from Nairobi, Kenya, building practical
              projects with HTML, CSS and JavaScript. I am eager to learn, contribute and grow as a
              software engineer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/project">
                <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                  View Projects <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">What I bring to the table</h2>
            <p className="mt-3 text-muted-foreground">
              A blend of hands-on technical experience, problem-solving mindset and a strong
              willingness to learn modern software engineering practices.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <HighlightCard
              icon={<Code className="h-6 w-6 text-teal" />}
              title="Web Development"
              description="Building responsive web pages and UI components with HTML, CSS and JavaScript."
            />
            <HighlightCard
              icon={<GitBranch className="h-6 w-6 text-coral" />}
              title="Version Control"
              description="Using Git and GitHub to manage code, track changes and deploy projects."
            />
            <HighlightCard
              icon={<Database className="h-6 w-6 text-teal" />}
              title="Data & Databases"
              description="Data entry, cleaning, validation and basic MySQL database experience."
            />
            <HighlightCard
              icon={<Wrench className="h-6 w-6 text-coral" />}
              title="IT Support"
              description="Workstation setup, device configuration, software installation and troubleshooting."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="rounded-2xl bg-teal-deep p-8 md:p-12 lg:p-16 text-center md:text-left relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-3xl font-bold tracking-tight text-white">Ready to grow with a team</h2>
                <p className="mt-3 text-primary-foreground/80">
                  I am actively seeking a Software Engineering Internship where I can contribute,
                  learn from experienced developers and build real-world solutions.
                </p>
              </div>
              <Link to="/contact">
                <Button size="lg" className="bg-coral text-white hover:bg-coral-soft hover:text-foreground border-0">
                  Contact Me
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function HighlightCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl bg-card p-6 card-elevated transition-transform hover:-translate-y-1">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-card-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
